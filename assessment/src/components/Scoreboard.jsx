// // Scoreboard.jsx - Add PDF download and fix certificate
// import React from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { generateCertificate } from "./generateCertificate";
// import { generateResultPDF } from "./generateResultPDF"; // Import the new PDF function

// function Scoreboard({ username, onLogout }) {
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   // Get data from navigation state with fallbacks
//   const { score = 0, totalQuestions = 0, percentage = 0, questions = [] } = location.state || {};

//   // ✅ Grading Logic
//   const getGradeInfo = (percent) => {
//     if (percent >= 90) return { grade: "A+", meaning: "Excellent" };
//     if (percent >= 80) return { grade: "A", meaning: "Very Good" };
//     if (percent >= 70) return { grade: "B", meaning: "Good" };
//     if (percent >= 60) return { grade: "C", meaning: "Average" };
//     if (percent >= 50) return { grade: "D", meaning: "Below Average" };
//     return { grade: "F", meaning: "Fail" };
//   };

//   const { grade, meaning } = getGradeInfo(percentage);

//   // ✅ Dynamic grade color
//   const gradeColor =
//     grade === "A+" ? "text-green-700"
//     : grade === "A" ? "text-green-600"
//     : grade === "B" ? "text-blue-600"
//     : grade === "C" ? "text-yellow-600"
//     : grade === "D" ? "text-orange-600"
//     : "text-red-600";

//   const handleDownloadCertificate = () => {
//     generateCertificate(username, score, totalQuestions, percentage, grade);
//   };

//   const handleDownloadResultPDF = () => {
//     generateResultPDF(username, questions, score, totalQuestions, percentage);
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800">
//       <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
//         <h1 className="text-3xl font-bold text-indigo-600 mb-4">
//           🏆 Test Scoreboard
//         </h1>

//         <p className="text-lg font-semibold mb-2">
//           <span className="text-gray-600">Username:</span> {username}
//         </p>

//         <p className="text-lg mb-2">
//           <span className="font-semibold">Score:</span> {score} / {totalQuestions}
//         </p>

//         <p
//           className={`text-lg font-semibold mb-2 ${
//             percentage >= 60 ? "text-green-600" : "text-red-600"
//           }`}
//         >
//           Percentage: {percentage.toFixed(2)}%
//         </p>

//         {/* ✅ Grade + Meaning */}
//         <div className="mb-6">
//           <p className={`text-xl font-bold ${gradeColor}`}>
//             Grade: {grade}
//           </p>
//           <p className="text-md text-gray-700 italic">{meaning}</p>
//         </div>

//         {/* Download Buttons */}
//         <div className="flex flex-col gap-3 mb-4">
//           {/* Always show Result PDF button */}
//           <button
//             onClick={handleDownloadResultPDF}
//             className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all"
//           >
//             📄 Download Result PDF
//           </button>

//           {/* Show Certificate button only if passed */}
//           {percentage >= 60 ? (
//             <button
//               onClick={handleDownloadCertificate}
//               className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all"
//             >
//               🎓 Download Certificate
//             </button>
//           ) : (
//             <p className="text-red-500 font-medium">
//               You need at least 60% to earn a certificate.
//             </p>
//           )}
//         </div>

//         <div className="mt-6 flex justify-center gap-3">
//           <button
//             onClick={() => navigate("/instructions")}
//             className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all"
//           >
//             Back to Instructions
//           </button>

//           <button
//             onClick={onLogout}
//             className="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Scoreboard;
// Scoreboard.jsx
import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// If you have these client-side generators, keep imports. If not, remove.
import generateResultPDF from "./generateResultPDF";
import generateCertificate from "./generateCertificate";

function Scoreboard({ questions: propQuestions = [] }) {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const lastResult = JSON.parse(localStorage.getItem("lastResult") || "null");

  const username = state.username || (lastResult && lastResult.username) || localStorage.getItem("username") || "Candidate";
  const score = state.score ?? (lastResult && lastResult.score) ?? 0;
  const totalQuestions = state.totalQuestions ?? (lastResult && lastResult.totalQuestions) ?? propQuestions.length;
  const percentage = state.percentage ?? (lastResult && lastResult.percentage) ?? (totalQuestions ? Math.round((score / totalQuestions) * 100) : 0);
  const resultPdfUrl = state.resultPdfUrl ?? (lastResult && lastResult.result_pdf_url) ?? null;
  const certificateUrl = state.certificateUrl ?? (lastResult && lastResult.certificate_url) ?? null;
  const questions = propQuestions.length ? propQuestions : (state.questions || []);

  const stats = useMemo(() => {
    const total = totalQuestions || questions.length;
    const answered = questions.filter(q => q.userAnswer !== null && q.userAnswer !== undefined && q.userAnswer !== "").length;
    return { total, answered };
  }, [questions, totalQuestions]);

  const handleDownloadResult = () => {
    if (resultPdfUrl) return window.open(resultPdfUrl, "_blank");
    if (typeof generateResultPDF === "function") return generateResultPDF(username, questions, score, stats.total, percentage);
    alert("Result PDF not available.");
  };

  const handleDownloadCertificate = () => {
    if (certificateUrl) return window.open(certificateUrl, "_blank");
    if (typeof generateCertificate === "function") {
      const grade = percentage >= 75 ? "Distinction" : (percentage >= 60 ? "Pass" : "Participation");
      return generateCertificate(username, score, stats.total, percentage, grade);
    }
    alert("Certificate not available.");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-2">Scoreboard</h2>
        <p className="text-sm text-gray-600">Candidate: {username}</p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded">
            <div className="text-sm text-gray-500">Score</div>
            <div className="text-2xl font-bold">{score} / {stats.total}</div>
          </div>

          <div className="p-4 bg-gray-50 rounded">
            <div className="text-sm text-gray-500">Percentage</div>
            <div className="text-2xl font-bold">{percentage}%</div>
          </div>

          <div className="p-4 bg-gray-50 rounded">
            <div className="text-sm text-gray-500">Answered</div>
            <div className="text-2xl font-bold">{stats.answered} / {stats.total}</div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={handleDownloadResult} className="px-4 py-2 bg-blue-700 text-white rounded">Download Result PDF</button>
          <button onClick={handleDownloadCertificate} className="px-4 py-2 bg-green-600 text-white rounded">Download Certificate</button>
          <button onClick={() => navigate("/")} className="ml-auto px-3 py-2 bg-gray-200 rounded">Home</button>
        </div>
      </div>
    </div>
  );
}

export default Scoreboard;
