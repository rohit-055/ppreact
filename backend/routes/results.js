// // backend/routes/results.js (ES MODULE VERSION)
// import express from "express";
// import path from "path";
// import fs from "fs";
// import multer from "multer";
// import pool from "../config/db.js";   // adjust if your database export name differs
// import { fileURLToPath } from "url";

// const router = express.Router();

// // ES module dirname fix
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // ---- Storage folder for result/certificate PDFs ----
// const uploadsRoot = path.join(__dirname, "..", "uploads", "results");
// fs.mkdirSync(uploadsRoot, { recursive: true });

// // Multer storage
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadsRoot);
//   },
//   filename: function (req, file, cb) {
//     const safe = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
//     cb(null, `${Date.now()}_${safe}`);
//   }
// });

// const upload = multer({ storage });

// // ---------------- POST /api/assessments/submit ----------------
// router.post("/assessments/submit", async (req, res) => {
//   try {
//     const { assessmentId, userId, answers = [] } = req.body;
//     if (!assessmentId || !userId)
//       return res.status(400).json({ success: false, message: "Missing assessmentId or userId" });

//     let totalQuestions = answers.length || 1;
//     let score = 0;

//     // SIMPLE SCORING LOGIC — replace with real scoring from DB
//     for (const a of answers) {
//       if (a.isCorrect) score++;
//       else if (a.selected_option && a.correct_option && a.selected_option === a.correct_option) score++;
//     }

//     const percentage = (score / totalQuestions) * 100;
//     let grade = "F";
//     if (percentage >= 90) grade = "A+";
//     else if (percentage >= 80) grade = "A";
//     else if (percentage >= 70) grade = "B";
//     else if (percentage >= 60) grade = "C";
//     else if (percentage >= 50) grade = "D";

//     const assessmentTitle = `Assessment ${assessmentId}`;

//     const insertQuery = `
//       INSERT INTO results (user_id, assessment_id, assessment_title, score, total_questions, percentage, grade)
//       VALUES ($1,$2,$3,$4,$5,$6,$7)
//       RETURNING *;
//     `;

//     const dbRes = await pool.query(insertQuery, [
//       userId,
//       assessmentId,
//       assessmentTitle,
//       score,
//       totalQuestions,
//       percentage.toFixed(2),
//       grade
//     ]);

//     res.json({
//       success: true,
//       data: {
//         result: dbRes.rows[0],
//         score,
//         totalQuestions,
//         percentage: Number(percentage.toFixed(2))
//       }
//     });

//   } catch (err) {
//     console.error("submit error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// // ---------------- POST /api/results/upload-pdf ----------------
// router.post("/api/results/upload-pdf", upload.single("file"), async (req, res) => {
//   try {
//     const file = req.file;
//     const { userId, assessmentId, type = "certificate" } = req.body;

//     if (!file || !userId || !assessmentId) {
//       if (file?.path) fs.unlinkSync(file.path);
//       return res.status(400).json({ success: false, message: "Missing parameters" });
//     }

//     const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
//     const relative = `/uploads/results/${path.basename(file.path)}`;
//     const url = `${BASE_URL}${relative}`;

//     const column = type === "result" ? "result_pdf_url" : "certificate_url";

//     const updateQuery = `UPDATE results SET ${column}=$1 WHERE user_id=$2 AND assessment_id=$3 RETURNING *;`;
//     const update = await pool.query(updateQuery, [url, userId, assessmentId]);

//     // If row does not exist — create minimal placeholder
//     if (update.rowCount === 0) {
//       const insert = `
//         INSERT INTO results (user_id, assessment_id, assessment_title, score, total_questions, percentage, grade, ${column})
//         VALUES ($1,$2,$3,0,0,0,'N/A',$4)
//         RETURNING *;
//       `;
//       const insertRes = await pool.query(insert, [userId, assessmentId, `Assessment ${assessmentId}`, url]);
//       return res.json({ success: true, url, data: insertRes.rows[0] });
//     }

//     return res.json({ success: true, url, data: update.rows[0] });

//   } catch (err) {
//     console.error("upload error:", err);
//     res.status(500).json({ success: false, message: "Upload error" });
//   }
// });

// // ---------------- GET /api/admin/results ----------------
// router.get("/admin/results", async (req, res) => {
//   try {
//     const q = `
//       SELECT r.*, u.username 
//       FROM results r
//       LEFT JOIN users u ON u.id = r.user_id
//       ORDER BY r.created_at DESC;
//     `;
//     const rRes = await pool.query(q);

//     res.json({ success: true, data: rRes.rows });
//   } catch (err) {
//     console.error("admin results error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// // ---------------- GET /api/results?userId= ----------------
// router.get("/results", async (req, res) => {
//   try {
//     const { userId } = req.query;
//     if (!userId)
//       return res.status(400).json({ success: false, message: "Missing userId" });

//     const q = `SELECT * FROM results WHERE user_id=$1 ORDER BY created_at DESC;`;
//     const rRes = await pool.query(q, [userId]);

//     res.json({ success: true, data: rRes.rows });
//   } catch (err) {
//     console.error("get results error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// export default router;
// backend/routes/results.js (ES MODULE VERSION)
import express from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import pool from "../config/db.js";
import { fileURLToPath } from "url";
import { requireAdmin } from "../middleware/auth.js";



const router = express.Router();

// ES module dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---- Storage folder for result/certificate PDFs ----
const uploadsRoot = path.join(__dirname, "..", "uploads", "results");
fs.mkdirSync(uploadsRoot, { recursive: true });

// Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsRoot);
  },
  filename: function (req, file, cb) {
    const safe = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    cb(null, `${Date.now()}_${safe}`);
  }
});

const upload = multer({ storage });

/* -------------------------------------------------------
   POST /api/assessments/submit
--------------------------------------------------------*/
router.post("/assessments/submit", async (req, res) => {
  try {
    const { assessmentId, userId, answers = [] } = req.body;

    if (!assessmentId || !userId)
      return res.status(400).json({ success: false, message: "Missing assessmentId or userId" });

    let totalQuestions = answers.length || 1;
    let score = 0;

    for (const a of answers) {
      if (a.isCorrect) score++;
      else if (a.selected_option && a.correct_option && a.selected_option === a.correct_option) score++;
    }

    const percentage = (score / totalQuestions) * 100;

    let grade = "F";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";

    const insertQuery = `
      INSERT INTO results (user_id, assessment_id, assessment_title, score, total_questions, percentage, grade)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *;
    `;

    const dbRes = await pool.query(insertQuery, [
      userId,
      assessmentId,
      `Assessment ${assessmentId}`,
      score,
      totalQuestions,
      percentage.toFixed(2),
      grade
    ]);

    res.json({
      success: true,
      data: dbRes.rows[0]
    });
  } catch (err) {
    console.error("submit error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* -------------------------------------------------------
   POST /api/results/upload-pdf
--------------------------------------------------------*/
router.post("/results/upload-pdf", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    const { userId, assessmentId, type = "certificate" } = req.body;

    if (!file || !userId || !assessmentId) {
      if (file?.path) fs.unlinkSync(file.path);
      return res.status(400).json({ success: false, message: "Missing parameters" });
    }

    const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
    const relative = `/uploads/results/${path.basename(file.path)}`;
    const url = `${BASE_URL}${relative}`;

    const column = type === "result" ? "result_pdf_url" : "certificate_url";

   const updateQuery = `
  UPDATE results 
  SET ${column}=$1 
  WHERE certificate_id = $2
  RETURNING *;
`;

const update = await pool.query(updateQuery, [
  url,
  req.body.certificate_id,userId, assessmentId
]);

  

    if (update.rowCount === 0) {
     const insert = `
  INSERT INTO results
  (user_id, assessment_id, assessment_title, score, total_questions, percentage, grade, ${column}, certificate_id)
  VALUES ($1,$2,$3,0,0,0,'N/A',$4,$5)
  RETURNING *;
`;

      const insertRes = await pool.query(insert, [userId, assessmentId, `Assessment ${assessmentId}`, url]);
      return res.json({ success: true, data: insertRes.rows[0] });
    }

    return res.json({ success: true, data: update.rows[0] });

  } catch (err) {
    console.error("upload error:", err);
    res.status(500).json({ success: false, message: "Upload error" });
  }
});

/* -------------------------------------------------------
   GET /api/admin/results  (Admin Dashboard)
--------------------------------------------------------*/
router.get("/admin/results", requireAdmin, async (req,res) => {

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

/* -------------------------------------------------------
   GET /api/results?userId=
--------------------------------------------------------*/
router.get("/results", async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId)
      return res.status(400).json({ success: false, message: "Missing userId" });

    const q = `SELECT * FROM results WHERE user_id=$1 ORDER BY created_at DESC;`;
    const rRes = await pool.query(q, [userId]);

    res.json({ success: true, data: rRes.rows });
  } catch (err) {
    console.error("get results error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
