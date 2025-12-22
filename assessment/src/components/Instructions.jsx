// Instructions.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000";

function Instructions({ onStartTest }) {
  const [lang, setLang] = useState("en");
  const [translations, setTranslations] = useState(null);
  const [user, setUser] = useState(null);
  const [courseTitle, setCourseTitle] = useState("");
  const [assessmentTitle, setAssessmentTitle] = useState("");
  const navigate = useNavigate();

  // fetch translations
  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/translations/${lang}`);
        setTranslations(res.data || {});
      } catch (err) {
        console.error("Translation fetch error:", err);
        setTranslations({
          title: "Assessment Instructions",
          subtitle: "Please read carefully",
          general: "General",
          navigation: "Navigation",
          instructions: ["Read carefully.", "Auto-save enabled."],
          guide: ["Use Next/Previous", "Use palette"],
          note_title: "Important",
          note: "Do not refresh during test.",
          start: "Start Test Now",
        });
      }
    };
    fetchTranslations();
  }, [lang]);

  // fetch user info
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token") || localStorage.getItem("authToken");
        if (!token) return;
        const res = await axios.get(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching user:", err);
        // fallback to localStorage
        try {
          const s = localStorage.getItem("user");
          if (s) setUser(JSON.parse(s));
        } catch {}
      }
    };
    fetchUser();
  }, []);

  // fetch assigned assessment
  useEffect(() => {
    const fetchAssigned = async () => {
      try {
        const token = localStorage.getItem("token") || localStorage.getItem("authToken");
        if (!token || !user?.id) return;
        const res = await axios.get(`${API_BASE}/api/assessments/assigned/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data && res.data.length > 0) {
          const assignment = res.data[0];
          setCourseTitle(assignment.course_title || "");
          setAssessmentTitle(assignment.assessment_title || "");
          try {
            localStorage.setItem("assignedAssessment", JSON.stringify(assignment));
          } catch (e) {
            console.warn("Could not cache assignedAssessment", e);
          }
        } else {
          // no assignment
          setCourseTitle("");
          setAssessmentTitle("");
        }
      } catch (err) {
        console.error("Error fetching assigned assessment:", err);
      }
    };
    fetchAssigned();
  }, [user]);

  const handleStart = () => {
    const cached = localStorage.getItem("assignedAssessment");
    if (!cached) {
      alert("No assigned assessment found. Contact admin.");
      return;
    }
    const assessment = JSON.parse(cached);
    // set a flag so TestPage allows entry
    localStorage.setItem("testStarted", "true");
    if (typeof onStartTest === "function") {
      onStartTest(assessment);
    } else {
      // fallback navigation if parent not provided
      window.location.href = "/test";
    }
  };

  if (!translations) {
    return <div className="text-center mt-10 text-lg font-semibold">🌐 Loading instructions...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6 border border-blue-200">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-blue-800">{courseTitle || translations.title}</h1>
            <p className="text-gray-600 text-sm">📝 {assessmentTitle || translations.subtitle}</p>
          </div>
          <div className="text-right">
            <h2 className="text-gray-700 text-sm">👤 {user?.username || localStorage.getItem("username") || "Candidate"}</h2>
            <p className="text-xs text-gray-500">Registered Candidate</p>
          </div>
        </div>

        {/* language toggle */}
        <div className="flex justify-end mb-6">
          <button onClick={() => setLang(l => (l === "en" ? "pa" : "en"))} className="px-3 py-1 bg-white border rounded">
            {lang === "en" ? "Switch to Punjabi" : "Switch to English"}
          </button>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-800 mb-2">{translations.title}</h2>
          <p className="text-gray-600 text-lg">{translations.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 rounded-xl p-5 shadow-sm border border-blue-200">
            <h3 className="text-xl font-semibold text-blue-700 mb-4">{translations.general}</h3>
            <ul className="space-y-2 text-gray-700">
              {translations.instructions?.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>

          <div className="bg-blue-50 rounded-xl p-5 shadow-sm border border-blue-200">
            <h3 className="text-xl font-semibold text-blue-700 mb-4">{translations.navigation}</h3>
            <ul className="space-y-2 text-gray-700">
              {translations.guide?.map((g, i) => <li key={i}>{g}</li>)}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleStart}
            disabled={!assessmentTitle}
            className={`px-10 py-3 rounded-full text-lg font-semibold shadow-lg ${!assessmentTitle ? "bg-gray-400 text-gray-200" : "bg-blue-700 text-white"}`}
          >
            {translations.start || "Start Test Now"}
          </button>
          {!assessmentTitle && <p className="mt-2 text-sm text-red-500">⏳ Please wait while we load your assessment...</p>}
        </div>
      </div>
    </div>
  );
}

export default Instructions;
