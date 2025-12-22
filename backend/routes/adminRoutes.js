import express from "express";
import { pool } from "../config/db.js";
import { requireAuth, requireAdmin, requireSuperAdmin} from "../middleware/auth.js";


const router = express.Router();

// Example admin-only route
router.get("/stats", requireAdmin, async (req, res) => {
  res.json({
    message: "Only admins can see this",
    serverTime: new Date(),
  });
});

// Example: list all users
router.get("/users", requireAdmin, async (req, res) => {
  // query all users
  const { rows } = await req.db.query("SELECT id, username, email, role FROM users");
  res.json(rows);
});

 // Example: only superadmin can see this
router.get("/super-stats", requireSuperAdmin, async (req, res) => {
  res.json({
    message: "Only superadmins can see this",
    serverTime: new Date(),
  });
});

// Superadmin: list all users with full details
router.get("/all-users", requireSuperAdmin, async (req, res) => {
  const { rows } = await req.db.query("SELECT * FROM users ORDER BY id");
  res.json(rows);
});

// Superadmin: promote/demote user role
router.put("/users/:id/role", requireSuperAdmin, async (req, res) => {
  const { role } = req.body;
  if (!["user", "admin", "superadmin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }
  await req.db.query("UPDATE users SET role = $1 WHERE id = $2", [role, req.params.id]);
  res.json({ message: `Role updated to ${role}` });
});
 router.get("/courses/:courseId/completions", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { courseId } = req.params;

    const q = `
      SELECT cc.user_id,
             cc.course_id,
             cc.progress_percent,
             cc.eligible_for_assessment,
             cc.admin_verified,
             cc.verified_at,
             u.name,
             u.username,
             u.belt_no
      FROM course_completion cc
      JOIN users u ON u.id = cc.user_id
      WHERE cc.course_id = $1
      ORDER BY cc.updated_at DESC, cc.progress_percent DESC
    `;

    const result = await pool.query(q, [courseId]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error("GET /api/admin/courses/:courseId/completions error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * POST /api/admin/courses/:courseId/verify
 * Body: { userId: number, action: "approve"|"reject", note?: string }
 *
 * Sets admin_verified true/false and writes to progress_audit_log.
 */
router.post("/courses/:courseId/verify", requireAuth, requireAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const adminId = req.user.id;
    const { courseId } = req.params;
    const { userId, action, note } = req.body;

    if (!userId || !["approve", "reject"].includes(action)) {
      return res.status(400).json({ success: false, message: "userId and valid action required" });
    }

    const verified = action === "approve";

    await client.query("BEGIN");

    // Update course_completion row (if no row exists, create one with progress 0 and admin flag)
    await client.query(
      `INSERT INTO course_completion (user_id, course_id, progress_percent, eligible_for_assessment, admin_verified, verified_by, verified_at, updated_at)
       VALUES ($1,$2,0,false,$3,$4, CASE WHEN $3 THEN now() ELSE NULL END, now())
       ON CONFLICT (user_id, course_id)
       DO UPDATE SET admin_verified = $3,
                     verified_by = CASE WHEN $3 THEN $4 ELSE NULL END,
                     verified_at = CASE WHEN $3 THEN now() ELSE NULL END,
                     updated_at = now()`,
      [userId, courseId, verified, adminId]
    );

    // Insert audit log
    await client.query(
      `INSERT INTO progress_audit_log (user_id, course_id, lesson_id, action, performed_by, note)
       VALUES ($1, $2, NULL, $3, $4, $5)`,
      [userId, courseId, verified ? "admin_verify" : "admin_unverify", adminId, note || null]
    );

    await client.query("COMMIT");
    res.json({ success: true, message: `User ${verified ? "approved" : "rejected"}` });
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    console.error("POST /api/admin/courses/:courseId/verify error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  } finally {
    client.release();
  }
});

/**
 * GET /api/admin/courses/:courseId/audit?userId=...
 * Returns progress_audit_log entries for a course (optionally filtered by user)
 */
router.get("/courses/:courseId/audit", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { courseId } = req.params;
    const { userId } = req.query;

    let q = `SELECT id, user_id, course_id, lesson_id, action, performed_by, note, created_at
             FROM progress_audit_log
             WHERE course_id = $1`;
    const params = [courseId];

    if (userId) {
      q += " AND user_id = $2 ORDER BY created_at DESC";
      params.push(userId);
    } else {
      q += " ORDER BY created_at DESC LIMIT 500"; // limit for safety
    }

    const result = await pool.query(q, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error("GET /api/admin/courses/:courseId/audit error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
router.get("/admin/results", async (req, res) => {
  try {
    const q = `
      SELECT r.*, u.username 
      FROM results r
      LEFT JOIN users u ON u.id = r.user_id
      ORDER BY r.created_at DESC;
    `;

    const rRes = await pool.query(q);

    res.json({ success: true, data: rRes.rows });
  } catch (err) {
    console.error("admin results error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
// ---------------- ADMIN GET ALL RESULTS ----------------
router.get("/results", requireAuth, requireAdmin, async (req, res) => {
  try {
    const query = `
      SELECT 
        r.id,
        r.user_id,
        u.username,
        r.assessment_id,
        r.assessment_title,
        r.score,
        r.total_questions,
        r.percentage,
        r.grade,
        r.certificate_url,
        r.result_pdf_url,
        r.created_at
      FROM results r
      LEFT JOIN users u ON u.id = r.user_id
      ORDER BY r.created_at DESC
    `;

    const result = await pool.query(query);

res.json({
  success: true,
  data: result.rows,
});


  } catch (err) {
    console.error("ADMIN RESULTS ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;