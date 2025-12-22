// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import QuestionPalette from "./QuestionPalette";
// import QuestionArea from "./QuestionArea";
// import generateCertificate from "./generateCertificate";
// import generateResultPdf from "./generateResultPDF";
// import axios from "axios";

// const API_BASE = "http://localhost:5000";

// function TestPage({
//   questions = [],
//   currentQuestionIndex = 0,
//   setCurrentQuestionIndex = () => {},
//   timeLeft = 0,
//   saveAndNext,
//   previousQuestion,
//   clearResponse,
//   markForReview,
//   saveCurrentAnswer,
// }) {

//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [assessmentTitle, setAssessmentTitle] = useState("Assessment");

//   useEffect(() => {
//     const fetchUserAndAssignment = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

//         const res = await axios.get(`${API_BASE}/api/auth/me`);
//         setUser(res.data);

//         const assigned = await axios.get(
//           `${API_BASE}/api/assessments/assigned/${res.data.id}`
//         );

//         if (assigned.data?.length > 0) {
//           setAssessmentTitle(assigned.data[0].assessment_title);
//         }

//       } catch {}
//     };
//     fetchUserAndAssignment();
//   }, []);

//   /** ==========================================================
//    * UPLOAD PDF TO BACKEND
//    * ========================================================== */
//   async function uploadPdf(pdfBlob, filename, userId, assessmentId, type, certificate_id) {

//     const fd = new FormData();
//     fd.append("file", pdfBlob, filename);
//     fd.append("userId", String(userId));
//     fd.append("assessmentId", String(assessmentId));
//     fd.append("type", type);
//     fd.append("certificate_id", certificate_id);

//     const token = localStorage.getItem("token");

//     const headers = {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "multipart/form-data",
//     };

//     const res = await axios.post(
//       `${API_BASE}/api/results/upload-pdf`,
//       fd,
//       { headers }
//     );

//     return res.data.url;
//   }

//   /** ==========================================================
//    * MAIN SUBMIT LOGIC
//    * ========================================================== */
//   async function submitToServer() {

//     try {

//       const token = localStorage.getItem("token");
//       axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

//       const answers = questions.map(q => ({
//         question_id: q.id,
//         selected_option: q.userAnswer ?? null,
//         correct_option: q.correctAnswer,
//       }));

//       const userId = user.id;
//       const assessmentId = JSON.parse(localStorage.getItem("assignedAssessment")).assessment_id;

//       /** 1️⃣ SUBMIT RESULTS TO DB */
//       const submitRes = await axios.post(`${API_BASE}/api/assessments/submit`, {
//         assessmentId, userId, answers
//       });

//       const resultData = submitRes.data.data.result;
//       const certificate_id = resultData.certificate_id;

//       const score = Number(resultData.score);
//       const totalQuestions = Number(resultData.total_questions);
//       const percentage = Number(resultData.percentage);

//       /** 2️⃣ GENERATE PDFs CLIENT-SIDE */
//       const certBlob = await generateCertificate(
//         user.username,
//         score,
//         totalQuestions,
//         percentage,
//         certificate_id
//       );

//       const resultBlob = await generateResultPdf(
//         user.username,
//         questions,
//         score,
//         totalQuestions,
//         percentage
//       );

//       const certId = Date.now();

//       /** 3️⃣ UPLOAD TO SERVER */
//       const certificate_url = await uploadPdf(
//         certBlob,
//         `${certId}.pdf`,
//         userId,
//         assessmentId,
//         "certificate",
//         certificate_id
//       );

//       const result_pdf_url = await uploadPdf(
//         resultBlob,
//         `result-${certId}.pdf`,
//         userId,
//         assessmentId,
//         "result",
//         certificate_id
//       );

//       /** 4️⃣ SAVE RESULT LOCALLY */
//       localStorage.setItem(
//         "lastResult",
//         JSON.stringify({
//           score,
//           totalQuestions,
//           percentage,
//           certificate_url,
//           result_pdf_url,
//         })
//       );

//       alert("Test submitted successfully!");

//       navigate("/my-learning");

//     } catch (err) {
//       console.log(err);
//       alert("Submit failed.");
//     }
//   }

//   /** ==========================================================
//    * HANDLE SUBMIT — Unified logic
//    * ========================================================== */
//   async function handleSubmit() {

//     const confirmSubmit = window.confirm(
//       "Submit test? Once submitted you cannot change answers."
//     );

//     if (!confirmSubmit) return;

//     await submitToServer();
//   }

//   /** ================= TIMER ================== */
//   const minutes = Math.floor(timeLeft / 60);
//   const seconds = timeLeft % 60;

//   return (
//     <div id="testPage" className="max-w-6xl mx-auto px-4 py-8">
//       <div className="bg-white rounded-lg shadow-lg overflow-hidden">

//         <div className="bg-blue-800 text-white p-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold">{assessmentTitle}</h1>
//           <div className="flex items-center gap-4">
//             <div>👤 {user?.username || "Candidate"}</div>
//             <div className="flex items-center gap-2">
//               <div className="bg-blue-700 px-4 py-1 rounded-full font-bold">
//                 ⏱ {`${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`}
//               </div>
//               <button
//                 onClick={handleSubmit}
//                 className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full font-medium transition"
//               >
//                 Submit Test
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row">
//           <QuestionPalette
//             questions={questions}
//             currentQuestionIndex={currentQuestionIndex}
//             setCurrentQuestionIndex={setCurrentQuestionIndex}
//             saveCurrentAnswer={saveCurrentAnswer}
//           />

//           <QuestionArea
//             question={questions[currentQuestionIndex]}
//             currentQuestionNumber={currentQuestionIndex + 1}
//             saveAndNext={saveAndNext}
//             previousQuestion={previousQuestion}
//             clearResponse={clearResponse}
//             markForReview={markForReview}
//           />
//         </div>

//       </div>
//     </div>
//   );
// }

// export default TestPage;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import QuestionPalette from "./QuestionPalette";
import QuestionArea from "./QuestionArea";
import generateCertificate from "./generateCertificate";
import generateResultPdf from "./generateResultPDF";
import axios from "axios";


const API_BASE = "http://localhost:5000";

function TestPage({
  questions,
  currentQuestionIndex,
  setCurrentQuestionIndex,
  timeLeft,
  saveAndNext,
  previousQuestion,
  clearResponse,
  markForReview,
  endTest,
}) {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [assessmentTitle, setAssessmentTitle] = useState("Assessment");

  // ===================== AUTO Score State =====================
  const [score, setScore] = useState(0);

  // ===================== TIMER UI Values =====================
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  // ===================== Auto Score Calculation =====================
  useEffect(() => {
    const sc = questions.filter(q =>
     q.userAnswer !== null && q.userAnswer === q.correctAnswer

    ).length;

    setScore(sc);
  }, [questions]);

  // ===================== Fetch User + Test Name =====================
  useEffect(() => {
    const fetchUserAndAssignment = async () => {
      try {
        const token = localStorage.getItem("token");
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        const res = await axios.get(`${API_BASE}/api/auth/me`);
        setUser(res.data);

        const assigned = await axios.get(
          `${API_BASE}/api/assessments/assigned/${res.data.id}`
        );

        if (assigned.data?.length > 0) {
          setAssessmentTitle(assigned.data[0].assessment_title);
        }

      } catch (err) {
        console.log(err);
      }
    };
    fetchUserAndAssignment();
  }, []);

  /** ==========================================================
  //    * UPLOAD PDF TO BACKEND
  //    * ========================================================== */
  async function uploadPdf(pdfBlob, filename, userId, assessmentId, type, certificate_id) {

    const fd = new FormData();
    fd.append("file", pdfBlob, filename);
    fd.append("userId", String(userId));
    fd.append("assessmentId", String(assessmentId));
    fd.append("type", type);
    fd.append("certificate_id", certificate_id);

    const token = localStorage.getItem("token");

    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    };

    const res = await axios.post(
      `${API_BASE}/api/results/upload-pdf`,
      fd,
      { headers }
    );

    return res.data.url;
  }

  /** ==========================================================
   * MAIN SUBMIT LOGIC
   * ========================================================== */
  async function submitToServer() {

    try {

      const token = localStorage.getItem("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const indexToLetter = ["A","B","C","D"];

const answers = questions.map(q => ({
    question_id: q.id,
    selected_option: q.userAnswer !== null ? q.userAnswer : null,
    correct_option: indexToLetter[q.correctAnswer]
}));

      const userId = user.id;
      const assessmentId = JSON.parse(localStorage.getItem("assignedAssessment")).assessment_id;

      /** 1️⃣ SUBMIT RESULTS TO DB */
      const submitRes = await axios.post(`${API_BASE}/api/assessments/submit`, {
        assessmentId, userId, answers
      });

      const resultData = submitRes.data.data.result;
      const certificate_id = resultData.certificate_id;

      const score = Number(resultData.score);
      const totalQuestions = Number(resultData.total_questions);
      const percentage = Number(resultData.percentage);

      /** 2️⃣ GENERATE PDFs CLIENT-SIDE */
      const certBlob = await generateCertificate(
        user.username,
        score,
        totalQuestions,
        percentage,
        certificate_id
      );

      const resultBlob = await generateResultPdf(
        user.username,
        questions,
        score,
        totalQuestions,
        percentage
      );

      const certId = Date.now();

      /** 3️⃣ UPLOAD TO SERVER */
      const certificate_url = await uploadPdf(
        certBlob,
        `${certId}.pdf`,
        userId,
        assessmentId,
        "certificate",
        certificate_id
      );

      const result_pdf_url = await uploadPdf(
        resultBlob,
        `result-${certId}.pdf`,
        userId,
        assessmentId,
        "result",
        certificate_id
      );

      /** 4️⃣ SAVE RESULT LOCALLY */
      localStorage.setItem(
        "lastResult",
        JSON.stringify({
          score,
          totalQuestions,
          percentage,
          certificate_url,
          result_pdf_url,
        })
      );

      alert("Test submitted successfully!");
    } catch (err) {
      console.log(err);
      alert("Submit failed.");
    }
submitToServer();
  } // <=== MISSING BRACE FIXED HERE

  return (
    <div id="testPage" className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">

        <div className="bg-blue-800 text-white p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">{assessmentTitle}</h1>
          <div className="flex items-center gap-4">

            <div>👤 {user?.username || "Candidate"}</div>

            <div className="flex items-center gap-2">

              <div className="bg-blue-700 px-4 py-1 rounded-full font-bold">
                ⏱ {`${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`}
              </div>

              <button
                onClick={endTest}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full font-medium transition"
              >
                Submit Test
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row">

          <QuestionPalette
            questions={questions}
            currentQuestionIndex={currentQuestionIndex}
            setCurrentQuestionIndex={setCurrentQuestionIndex}
          />

          <QuestionArea
            question={questions[currentQuestionIndex]}
            currentQuestionNumber={currentQuestionIndex + 1}

            // UPDATED SAVE
            saveAndNext={(value) => saveAndNext(Number(value))}

            previousQuestion={previousQuestion}
            clearResponse={clearResponse}
            markForReview={markForReview}
          />

        </div>
      </div>
    </div>
  );
}

export default TestPage;
