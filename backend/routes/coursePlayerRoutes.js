// import express from "express";
// import { pool } from "../config/db.js";
// import { requireAuth } from "../middleware/auth.js";

// const router = express.Router();

// /* 1. Get course details + lessons */
// router.get("/:id/details", async (req, res) => {
//   try {
//     const courseId = req.params.id;

//     const courseQ = await pool.query("SELECT * FROM courses WHERE id=$1", [courseId]);
//     if (courseQ.rowCount === 0) return res.json({ success: false, message: "Course not found" });

//     const lessonsQ = await pool.query(
//       "SELECT * FROM lessons WHERE course_id=$1 ORDER BY position ASC",
//       [courseId]
//     );

//     res.json({ success: true, course: courseQ.rows[0], lessons: lessonsQ.rows });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// /* 2. Mark lesson complete (or incomplete) + calculate progress */
// router.post("/:courseId/progress", requireAuth, async (req, res) => {
//   try {
//     const { courseId } = req.params;
//     const userId = req.user.id;
//     const { lessonId, completed } = req.body;

//     await pool.query(
//       `INSERT INTO course_progress (user_id, course_id, lesson_id, completed, updated_at)
//        VALUES ($1,$2,$3,$4,now())
//        ON CONFLICT (user_id, lesson_id)
//        DO UPDATE SET completed=$4, updated_at=now()`,
//       [userId, courseId, lessonId, completed]
//     );

//     // calculate overall progress
//     const totalRes = await pool.query("SELECT COUNT(*) FROM lessons WHERE course_id=$1", [courseId]);
//     const doneRes = await pool.query(
//       "SELECT COUNT(*) FROM course_progress WHERE user_id=$1 AND course_id=$2 AND completed=true",
//       [userId, courseId]
//     );

//     const total = parseInt(totalRes.rows[0].count);
//     const completedLessons = parseInt(doneRes.rows[0].count);

//     const progress = total === 0 ? 0 : Math.round((completedLessons / total) * 100);

//     const eligibleForAssessment = progress === 100;

//     res.json({
//       success: true,
//       progress,
//       eligibleForAssessment
//     });

//   } catch (err) {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// /* 3. Get progress (for assessment portal OR player) */
// router.get("/:courseId/progress", requireAuth, async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { courseId } = req.params;

//     const lessons = await pool.query(
//       "SELECT lesson_id, completed FROM course_progress WHERE user_id=$1 AND course_id=$2",
//       [userId, courseId]
//     );

//     const totalRes = await pool.query("SELECT COUNT(*) FROM lessons WHERE course_id=$1", [courseId]);
//     const total = parseInt(totalRes.rows[0].count);

//     const completedLessons = lessons.rows.filter(l => l.completed).length;
//     const progress = total === 0 ? 0 : Math.round((completedLessons / total) * 100);

//     res.json({
//       success: true,
//       progress,
//       lessons: lessons.rows,
//       eligibleForAssessment: progress === 100
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// export default router;
// routes/coursePlayerRoutes.js
import express from "express";
import { pool } from "../config/db.js"; // adjust path to your DB pool
import { requireAuth } from "../middleware/auth.js"; // adjust path to your auth middleware

const router = express.Router();

/**
 * POST /api/courses/:courseId/progress
 * Body: { lessonId: number, completed: boolean }
 *
 * - Upserts per-lesson completion (course_progress table assumed)
 * - Writes an entry to progress_audit_log
 * - Recomputes progress_percent and upserts into course_completion
 *   - preserves admin_verified if present (admin decision remains authoritative)
 * - Response contains progress, adminVerified, verifiedAt
 */
router.post("/:courseId/progress", requireAuth, async (req, res) => {
  const client = await pool.connect();
  try {
    const { courseId } = req.params;
    const userId = req.user.id;
    const { lessonId, completed } = req.body;

    if (!lessonId || typeof completed !== "boolean") {
      return res.status(400).json({ success: false, message: "lessonId and completed (boolean) are required" });
    }

    await client.query("BEGIN");

    // 1) upsert per-lesson progress (table name: course_progress)
    await client.query(
      `INSERT INTO course_progress (user_id, course_id, lesson_id, completed, updated_at)
       VALUES ($1, $2, $3, $4, now())
       ON CONFLICT (user_id, lesson_id)
       DO UPDATE SET completed = EXCLUDED.completed, updated_at = now()`,
      [userId, courseId, lessonId, completed]
    );

    // 2) audit log
    await client.query(
      `INSERT INTO progress_audit_log (user_id, course_id, lesson_id, action, performed_by)
       VALUES ($1, $2, $3, $4, $1)`,
      [userId, courseId, lessonId, completed ? "mark_completed" : "mark_uncompleted"]
    );

    // 3) compute progress %
    const totalRes = await client.query("SELECT COUNT(*) FROM lessons WHERE course_id=$1", [courseId]);
    const totalLessons = parseInt(totalRes.rows[0] ? totalRes.rows[0].count : "0", 10);

    const doneRes = await client.query(
      "SELECT COUNT(*) FROM course_progress WHERE user_id=$1 AND course_id=$2 AND completed = true",
      [userId, courseId]
    );
    const completedCount = parseInt(doneRes.rows[0] ? doneRes.rows[0].count : "0", 10);

    const progressPercent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

    // 4) Determine eligibility flag by progress (kept for tracking only).
    // Note: assessment gating is controlled by admin_verified (admin decision).
    const eligibleForAssessment = progressPercent === 100;

    // 5) Upsert into course_completion but preserve admin_verified if already true.
    // If admin_verified is true already, keep it true (admin decision remains authoritative).
    await client.query(
      `INSERT INTO course_completion (user_id, course_id, progress_percent, eligible_for_assessment, updated_at)
       VALUES ($1, $2, $3, $4, now())
       ON CONFLICT (user_id, course_id)
       DO UPDATE
         SET progress_percent = EXCLUDED.progress_percent,
             eligible_for_assessment = CASE WHEN course_completion.admin_verified = true THEN TRUE ELSE EXCLUDED.eligible_for_assessment END,
             updated_at = now()`,
      [userId, courseId, progressPercent, eligibleForAssessment]
    );

    await client.query("COMMIT");

    // Fetch and return up-to-date course_completion info
    const ccRes = await pool.query(
      "SELECT progress_percent, eligible_for_assessment, admin_verified, verified_at FROM course_completion WHERE user_id=$1 AND course_id=$2",
      [userId, courseId]
    );
    const ccRow = ccRes.rows[0] || null;

    res.json({
      success: true,
      progress: progressPercent,
      eligibleForAssessment: eligibleForAssessment,
      adminVerified: ccRow ? !!ccRow.admin_verified : false,
      verifiedAt: ccRow ? ccRow.verified_at : null
    });
  } catch (err) {
    try { await client.query("ROLLBACK"); } catch (e) {}
    console.error("POST /courses/:courseId/progress error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  } finally {
    client.release();
  }
});

/**
 * GET /api/courses/:courseId/progress
 *
 * Returns:
 * {
 *   success: true,
 *   progress: number,
 *   lessons: [{ lesson_id, completed }],
 *   eligibleForAssessment: boolean,  // helpful to display progress completion
 *   adminVerified: boolean,
 *   verifiedAt: timestamp | null
 * }
 *
 * NOTE: Per your instruction, the assessment portal should consider admin_verified
 * as the authoritative flag for allowing assessments. The portal doesn't need to
 * perform additional eligibility checks beyond reading adminVerified (or use the
 * admin APIs).
 */
router.get("/:courseId/progress", requireAuth, async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const lessonsRes = await pool.query(
      "SELECT lesson_id, completed FROM course_progress WHERE user_id=$1 AND course_id=$2 ORDER BY lesson_id",
      [userId, courseId]
    );

    const totalRes = await pool.query("SELECT COUNT(*) FROM lessons WHERE course_id=$1", [courseId]);
    const totalLessons = parseInt(totalRes.rows[0] ? totalRes.rows[0].count : "0", 10);

    const completedCount = lessonsRes.rows.filter((r) => r.completed).length;
    const progressPercent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

    const ccRes = await pool.query(
      "SELECT progress_percent, eligible_for_assessment, admin_verified, verified_at FROM course_completion WHERE user_id=$1 AND course_id=$2",
      [userId, courseId]
    );
    const ccRow = ccRes.rows[0] || null;

    res.json({
      success: true,
      progress: progressPercent,
      lessons: lessonsRes.rows,
      eligibleForAssessment: ccRow ? !!ccRow.eligible_for_assessment : (progressPercent === 100),
      adminVerified: ccRow ? !!ccRow.admin_verified : false,
      verifiedAt: ccRow ? ccRow.verified_at : null
    });
  } catch (err) {
    console.error("GET /courses/:courseId/progress error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
