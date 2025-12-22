// controllers/assessmentController.js
import { pool } from "../config/db.js";

/**
 * ✅ Fetch questions for a given course & assessment
 */
export const getAssessmentQuestions = async (req, res) => {
  try {
    const { courseId, assessmentId } = req.params;

    // 🔒 Validate inputs
    if (!courseId || !assessmentId) {
      return res.status(400).json({
        success: false,
        message: "Missing courseId or assessmentId in request params",
      });
    }

    // ✅ Fetch course & assessment info
    const assessmentResult = await pool.query(
      `SELECT 
         a.id AS assessment_id,
         a.title AS assessment_title, 
         c.id AS course_id, 
         c.name AS course_name
       FROM assessments a
       JOIN courses c ON a.course_id = c.id
       WHERE a.id = $1 AND c.id = $2`,
      [assessmentId, courseId]
    );

    if (assessmentResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found for this course",
      });
    }

    // ✅ Fetch questions
    const questionsResult = await pool.query(
      `SELECT 
         id AS question_id,
         question_text,
         option_a,
         option_b,
         option_c,
         option_d,
         correct_option
       FROM questions
       WHERE course_id = $1 AND assessment_id = $2
       ORDER BY id ASC`,
      [courseId, assessmentId]
    );

    if (questionsResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No questions found for this assessment",
      });
    }

    // ✅ Return combined structured response
    return res.json({
      success: true,
      course: assessmentResult.rows[0].course_name,
      assessment: assessmentResult.rows[0].assessment_title,
      totalQuestions: questionsResult.rows.length,
      questions: questionsResult.rows,
    });
  } catch (err) {
    console.error("❌ Error fetching questions:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * ✅ Submit assessment results
 */
// export const submitAssessment = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     const { assessmentId, answers } = req.body;

//     if (!userId || !assessmentId) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Missing userId or assessmentId" });
//     }

//     // ✅ Check if user has already attempted
//     const previous = await pool.query(
//       "SELECT * FROM attempts WHERE user_id = $1 AND assessment_id = $2 LIMIT 1",
//       [userId, assessmentId]
//     );

//     if (previous.rows.length > 0) {
//       return res.status(400).json({
//         success: false,
//         message: "You have already attempted this assessment",
//       });
//     }

//     // ✅ Fetch all correct answers
//     const questionsResult = await pool.query(
//       "SELECT id, correct_option FROM questions WHERE assessment_id = $1",
//       [assessmentId]
//     );

//     const questions = questionsResult.rows;
//     let score = 0;
//     const totalQuestions = questions.length;

//     // ✅ Compare answers
//     questions.forEach((q) => {
//       const userAnswer = answers.find((a) => a.question_id === q.id);
//       if (userAnswer && userAnswer.selected_option === q.correct_option) {
//         score++;
//       }
//     });

//     // ✅ Save attempt
//     await pool.query(
//       `INSERT INTO attempts (user_id, assessment_id, score, total_questions)
//        VALUES ($1, $2, $3, $4)`,
//       [userId, assessmentId, score, totalQuestions]
//     );

//     res.json({
//       success: true,
//       message: "Assessment submitted successfully",
//       score,
//       totalQuestions,
//     });
//   } catch (err) {
//     console.error("❌ Error submitting assessment:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };
export const submitAssessment = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { assessmentId, answers } = req.body;

    if (!userId || !assessmentId) {
      return res.status(400).json({
        success: false,
        message: "Missing userId or assessmentId",
      });
    }

    // === FETCH QUESTIONS ===
    const qResult = await pool.query(
      "SELECT id, correct_option FROM questions WHERE assessment_id=$1",
      [assessmentId]
    );

    if (qResult.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No questions found for this assessment",
      });
    }

    const questions = qResult.rows;
    const totalQuestions = questions.length;

    // ==== MAPPING LETTER TO INDEX FIX ====
    const letterToIndex = { A: 0, B: 1, C: 2, D: 3 };

    let score = 0;

    questions.forEach(q => {
      const userAns = answers.find(a => a.question_id === q.id);

      if (
        userAns &&
        userAns.selected_option !== null &&
        Number(userAns.selected_option) === letterToIndex[q.correct_option]
      ) {
        score++;
      }
    });

    const percentage = ((score / totalQuestions) * 100).toFixed(2);

    // === GRADE LOGIC ===
    let grade = "F";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";

    // === FETCH ASSESSMENT TITLE ===
    const at = await pool.query(
      "SELECT title FROM assessments WHERE id=$1 LIMIT 1",
      [assessmentId]
    );

    const assessmentTitle = at.rows[0]?.title || `Assessment ${assessmentId}`;

    // ---------- CERTIFICATE ID GENERATION ----------
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const dateString = `${yyyy}${mm}${dd}`;

    const seqRes = await pool.query(
      `SELECT certificate_id
       FROM results
       WHERE certificate_id LIKE $1
       ORDER BY id DESC
       LIMIT 1`,
      [`PP-CERT-${dateString}-%`]
    );

    let nextSeq = 1;
    if (seqRes.rows.length > 0) {
      const lastId = seqRes.rows[0].certificate_id;
      const lastNum = parseInt(lastId.split("-")[3]);
      nextSeq = lastNum + 1;
    }

    const seqFormatted = String(nextSeq).padStart(4, "0");
    const certificate_id = `PP-CERT-${dateString}-${seqFormatted}`;

    // ----------- INSERT INTO RESULT TABLE -----------
    const insert = await pool.query(
      `INSERT INTO results 
      (user_id, assessment_id, assessment_title, score, total_questions, percentage, grade, certificate_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *`,
      [
        userId,
        assessmentId,
        assessmentTitle,
        score,
        totalQuestions,
        percentage,
        grade,
        certificate_id
      ]
    );

    return res.json({
      success: true,
      data: insert.rows[0],
      score,
      totalQuestions,
      percentage,
      grade,
      certificate_id,
    });

  } catch (err) {
    console.error("submit error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * ✅ Check if user already attempted a given assessment
 */
export const checkPreviousAttempt = async (req, res) => {
  try {
    const { courseId, assessmentId } = req.params;
    const userId = req.user?.id;

    if (!userId || !courseId || !assessmentId) {
      return res
        .status(400)
        .json({ success: false, message: "Missing userId, courseId, or assessmentId" });
    }

    const attemptResult = await pool.query(
      `SELECT * FROM attempts
       WHERE user_id = $1 AND assessment_id = $2
       LIMIT 1`,
      [userId, assessmentId]
    );

    if (attemptResult.rows.length > 0) {
      return res.json({
        attempted: true,
        attempt: attemptResult.rows[0],
      });
    }

    res.json({ attempted: false });
  } catch (err) {
    console.error("❌ Attempt check error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * ✅ (Optional) Get assigned assessments for a user
 * This is used by Instructions.jsx to show available tests
 */
export const getAssignedAssessments = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const assignedRes = await pool.query(
      `SELECT a.id AS assessment_id, a.title AS assessment_title,
              c.id AS course_id, c.name AS course_name
       FROM user_assessments ua
       JOIN assessments a ON ua.assessment_id = a.id
       JOIN courses c ON a.course_id = c.id
       WHERE ua.user_id = $1`,
      [userId]
    );

    res.json(assignedRes.rows);
  } catch (err) {
    console.error("❌ Error fetching assigned assessments:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};