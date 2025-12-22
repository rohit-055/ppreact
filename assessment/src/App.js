// import React, { useState, useEffect } from "react";
// import {
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
// import axios from "axios";

// import LoginPage from "./components/LoginPage";
// import Instructions from "./components/Instructions";
// import TestPage from "./components/TestPage";
// import Scoreboard from "./components/Scoreboard";
// import { generateCertificate } from "./components/generateCertificate";

// const initialQuestions = [];

// function App() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // ========================
//   // AUTH STATE
//   // ========================
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [username, setUsername] = useState("");
//   const [role, setRole] = useState("");
//   const [authToken, setAuthToken] = useState(null);

//   // ========================
//   // TEST STATE
//   // ========================
//   const [testStarted, setTestStarted] = useState(false);
//   const [questions, setQuestions] = useState(initialQuestions);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [timeLeft, setTimeLeft] = useState(20 * 60);

//   // ========================
//   // RESTORE LOGIN / TEST
//   // ========================
//   useEffect(() => {
//     const token = localStorage.getItem("authToken");
//     const savedUser = localStorage.getItem("username");
//     const savedRole = localStorage.getItem("role");
//     const savedTest = localStorage.getItem("testStarted") === "true";

//     const savedQuestions = localStorage.getItem("questions");
//     const savedIndex = parseInt(
//       localStorage.getItem("currentQuestionIndex") || "0"
//     );
//     const savedTime = parseInt(localStorage.getItem("timeLeft") || "0");

//     if (token && savedUser) {
//       setAuthToken(token);
//       setIsLoggedIn(true);
//       setUsername(savedUser);
//       setRole(savedRole || "");
//     }

//     if (savedTest) {
//       setTestStarted(true);
//       if (savedQuestions) setQuestions(JSON.parse(savedQuestions));
//       setCurrentQuestionIndex(savedIndex);
//       setTimeLeft(savedTime);
//     }
//   }, []);

//   // ========================
//   // PERSIST TEST STATE
//   // ========================
//   useEffect(() => {
//     localStorage.setItem("testStarted", testStarted);
//     localStorage.setItem("questions", JSON.stringify(questions));
//     localStorage.setItem("currentQuestionIndex", currentQuestionIndex);
//     localStorage.setItem("timeLeft", timeLeft);
//   }, [testStarted, questions, currentQuestionIndex, timeLeft]);

//   // ========================
//   // LOGIN SUCCESS HANDLER
//   // ========================
//   const handleLoginSuccess = (user, userRole, token) => {
//     setIsLoggedIn(true);
//     setUsername(user);
//     setRole(userRole);
//     setAuthToken(token);

//     localStorage.setItem("username", user);
//     localStorage.setItem("role", userRole);
//     localStorage.setItem("authToken", token);

//     navigate("/instructions");
//   };

//   // ========================
//   // LOGOUT
//   // ========================
//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     setUsername("");
//     setRole("");
//     setAuthToken(null);
//     setTestStarted(false);

//     localStorage.clear();
//     navigate("/");
//   };

//   // ========================
//   // FETCH QUESTIONS
//   // ========================
//   useEffect(() => {
//     const fetchQuestions = async () => {
//       try {
//         const response = await axios.get(
//           "http://localhost:5000/api/questions"
//         );
//         const data = response.data;

//         let formatted = data.map((q) => {
//           const letterToIndex = { A: 0, B: 1, C: 2, D: 3 };
//           const correctAnswerIndex = letterToIndex[q.correct_option];

//           return {
//             question: q.question_text || q.question,
//             options: [q.option_a, q.option_b, q.option_c, q.option_d],
//             correctAnswer: correctAnswerIndex,
//             userAnswer: null,
//             marked: false,
//           };
//         });

//         // Shuffle
//         for (let i = formatted.length - 1; i > 0; i--) {
//           const j = Math.floor(Math.random() * (i + 1));
//           [formatted[i], formatted[j]] = [formatted[j], formatted[i]];
//         }

//         formatted = formatted.slice(0, 20);
//         setQuestions(formatted);
//       } catch (error) {
//         console.error("Error loading questions:", error);
//       }
//     };

//     fetchQuestions();
//   }, []);

//   // ========================
//   // TIMER HANDLER
//   // ========================
//   useEffect(() => {
//     if (!testStarted) return;

//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(timer);
//           endTest();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [testStarted]);

//   // ========================
//   // START TEST
//   // ========================
//   const startTest = () => {
//     setTestStarted(true);
//     setCurrentQuestionIndex(0);
//     setTimeLeft(20 * 60);
//     navigate("/TestPage");
//   };

//   // ========================
//   // END TEST
//   // ========================
//   const endTest = () => {
//     setTestStarted(false);

//     let score = 0;
//     questions.forEach((q) => {
//       if (q.userAnswer === q.correctAnswer) score++;
//     });

//     const totalQuestions = questions.length;
//     const percentage = (score / totalQuestions) * 100;

//     const attemptedQuestions = questions.map((q) => ({
//       ...q,
//       isCorrect: q.userAnswer === q.correctAnswer,
//       isAttempted: q.userAnswer !== null,
//     }));

//     if (percentage >= 60) {
//       const grade =
//         percentage >= 90
//           ? "A+"
//           : percentage >= 75
//           ? "A"
//           : percentage >= 60
//           ? "B"
//           : "C";

//       generateCertificate(
//         username,
//         score,
//         totalQuestions,
//         percentage,
//         grade
//       );
//     }

//     navigate("/scoreboard", {
//       state: {
//         score,
//         totalQuestions,
//         percentage,
//         questions: attemptedQuestions,
//       },
//     });

//     setQuestions(initialQuestions);
//     setCurrentQuestionIndex(0);
//     setTimeLeft(20 * 60);

//     localStorage.removeItem("testStarted");
//     localStorage.removeItem("questions");
//     localStorage.removeItem("currentQuestionIndex");
//     localStorage.removeItem("timeLeft");
//   };

//   // ========================
//   // ROUTES
//   // ========================
//   return (
//     <Routes>
//       <Route path="/" element={<LoginPage onLogin={handleLoginSuccess} />} />

//       <Route
//         path="/instructions"
//         element={
//           isLoggedIn ? (
//             <Instructions onStartTest={startTest} />
//           ) : (
//             <Navigate to="/" />
//           )
//         }
//       />

//       <Route
//         path="/TestPage"
//         element={
//           testStarted && isLoggedIn ? (
//             <TestPage
//               username={username}
//               questions={questions}
//               currentQuestionIndex={currentQuestionIndex}
//               setCurrentQuestionIndex={setCurrentQuestionIndex}
//               timeLeft={timeLeft}
//               endTest={endTest}
//               saveAndNext={(selected) => {
//                 const newQ = [...questions];
//                 newQ[currentQuestionIndex].userAnswer = selected;
//                 setQuestions(newQ);
//                 setCurrentQuestionIndex((i) =>
//                   i < questions.length - 1 ? i + 1 : i
//                 );
//               }}
//               previousQuestion={() =>
//                 setCurrentQuestionIndex((i) => (i > 0 ? i - 1 : 0))
//               }
//               clearResponse={() => {
//                 const newQ = [...questions];
//                 newQ[currentQuestionIndex].userAnswer = null;
//                 setQuestions(newQ);
//               }}
//               markForReview={() => {
//                 const newQ = [...questions];
//                 newQ[currentQuestionIndex].marked =
//                   !newQ[currentQuestionIndex].marked;
//                 setQuestions(newQ);
//               }}
//             />
//           ) : (
//             <Navigate to="/instructions" />
//           )
//         }
//       />

//       <Route
//         path="/scoreboard"
//         element={
//           isLoggedIn ? (
//             <Scoreboard
//               username={username}
//               score={location.state?.score || 0}
//               totalQuestions={location.state?.totalQuestions || 0}
//               percentage={location.state?.percentage || 0}
//               onLogout={handleLogout}
//             />
//           ) : (
//             <Navigate to="/" />
//           )
//         }
//       />

//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// }

// export default App;
import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import axios from "axios";

import LoginPage from "./components/LoginPage";
import Instructions from "./components/Instructions";
import TestPage from "./components/TestPage";
import TestSubmitSuccess from "./components/TestSubmitSuccess";

const initialQuestions = [];

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // ==========================
  // AUTH STATE
  // ==========================
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [authToken, setAuthToken] = useState(null);

  // ==========================
  // TEST STATE
  // ==========================
  const [testStarted, setTestStarted] = useState(false);
  const [questions, setQuestions] = useState(initialQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20 * 60);

  // ==========================
  // LOGIN RESTORE
  // ==========================
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const savedUser = localStorage.getItem("username");
    const savedRole = localStorage.getItem("role");

    if (token && savedUser) {
      setAuthToken(token);
      setIsLoggedIn(true);
      setUsername(savedUser);
      setRole(savedRole || "");
    }
  }, []);

  // ==========================
  // LOGIN SUCCESS
  // ==========================
  const handleLoginSuccess = (user, userRole, token) => {
    setIsLoggedIn(true);
    setUsername(user);
    setRole(userRole);
    setAuthToken(token);

    localStorage.setItem("username", user);
    localStorage.setItem("role", userRole);
    localStorage.setItem("authToken", token);

    navigate("/instructions");
  };

  // ==========================
  // LOGOUT
  // ==========================
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setRole("");
    setAuthToken(null);
    setTestStarted(false);
    localStorage.clear();
    navigate("/");
  };

  // ==========================
  // LOAD QUESTIONS
  // ==========================
 // ==========================
// LOAD QUESTIONS
// ==========================
useEffect(() => {
  const fetchQuestions = async () => {
    try {

      // Read assigned test data from localStorage
      const assigned = JSON.parse(localStorage.getItem("assignedAssessment"));

      if (!assigned) {
        console.log("❌ No assigned assessment found");
        return;
      }

      const courseId = assigned.course_id;
      const assessmentId = assigned.assessment_id;
      const token = localStorage.getItem("authToken");

      if (!token) {
        console.log("❌ No token found");
        return;
      }

      // Backend assessment questions fetch
      const res = await axios.get(
        `http://localhost:5000/api/assessments/${courseId}/${assessmentId}/questions`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = res.data.questions;
      const letterToIndex = { A: 0, B: 1, C: 2, D: 3 };

      let formatted = data.map(q => ({
        id: q.question_id, 
        question: q.question_text,
        options: [
          q.option_a,
          q.option_b,
          q.option_c,
          q.option_d,
        ],
        correctAnswer: letterToIndex[q.correct_option],
        userAnswer: null,
        marked: false,
      }));

      // Shuffle Questions
      for (let i = formatted.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [formatted[i], formatted[j]] = [formatted[j], formatted[i]];
      }

      formatted = formatted.slice(0, 20);

      setQuestions(formatted);

    } catch (err) {
      console.log("❌ QUESTION LOAD ERROR:", err);
    }
  };

  fetchQuestions();
}, []);

  // ==========================
  // TIMER
  // ==========================
  useEffect(() => {
    if (!testStarted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          endTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [testStarted]);

  // ==========================
  // START TEST
  // ==========================
  const startTest = () => {
    setTestStarted(true);
    setCurrentQuestionIndex(0);
    setTimeLeft(20 * 60);
    navigate("/TestPage");
  };

  // ==========================
  // SAVE & NEXT ANSWER
  // ==========================
  const saveAndNext = (selected) => {
    const newQ = [...questions];

    newQ[currentQuestionIndex].userAnswer = Number(selected);
    setQuestions(newQ);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  // ==========================
  // END TEST & SUBMIT
  // ==========================
  const endTest = async () => {
    try {
      setTestStarted(false);

      let obtainedScore = 0;
      const indexToLetter = ["A", "B", "C", "D"];

      questions.forEach((q) => {
        if (q.userAnswer === q.correctAnswer) obtainedScore++;
      });

      const token = localStorage.getItem("authToken");

      await axios.post(
        "http://localhost:5000/api/assessments/submit",
        {
          assessmentId: JSON.parse(
            localStorage.getItem("assignedAssessment")
          ).assessment_id,

          score: obtainedScore,

          answers: questions.map((q) => ({
            question_id: q.id,
           
              selected_option:
  q.userAnswer !== null ? q.userAnswer : null,

            correct_option: indexToLetter[q.correctAnswer],
          })),
        },

        { headers: { Authorization: `Bearer ${token}` } }
      );

      navigate("/submitted");

    } catch (error) {
      console.log(error);
      alert("Submit failed");
    }
  };

  // ==========================
  // ROUTES
  // ==========================
  return (
    <Routes>
      <Route path="/" element={<LoginPage onLogin={handleLoginSuccess} />} />

      <Route
        path="/instructions"
        element={
          isLoggedIn ? (
            <Instructions onStartTest={startTest} />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
        path="/TestPage"
        element={
          testStarted && isLoggedIn ? (
            <TestPage
              username={username}
              questions={questions}
              currentQuestionIndex={currentQuestionIndex}
              setCurrentQuestionIndex={setCurrentQuestionIndex}
              timeLeft={timeLeft}
              endTest={endTest}
              saveAndNext={saveAndNext}
              previousQuestion={() =>
                setCurrentQuestionIndex((i) => (i > 0 ? i - 1 : 0))
              }
              clearResponse={() => {
                const newQ = [...questions];
                newQ[currentQuestionIndex].userAnswer = null;
                setQuestions(newQ);
              }}
              markForReview={() => {
                const newQ = [...questions];
                newQ[currentQuestionIndex].marked =
                  !newQ[currentQuestionIndex].marked;
                setQuestions(newQ);
              }}
            />
          ) : (
            <Navigate to="/submitted" />
          )
        }
      />

      <Route path="/submitted" element={<TestSubmitSuccess />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
