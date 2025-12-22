// CoursePlayer.jsx
import React, { useEffect, useState, useRef } from "react";
import ReactPlayer from "react-player";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function CoursePlayer() {
  const { id: courseId } = useParams();
  const navigate = useNavigate();
  const playerRef = useRef(null);

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);

  const [progressPercent, setProgressPercent] = useState(0);
  const [userProgress, setUserProgress] = useState([]);
  const [eligibleForAssessment, setEligibleForAssessment] = useState(false);

  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);

  // =============================
  // Fetch course details + lessons
  // =============================
  useEffect(() => {
    setLoading(true);

    fetch(`/api/courses/${courseId}/details`)
      .then((res) => res.json())
      .then(async (data) => {
        if (!data.success) {
          navigate("/");
          return;
        }

        setCourse(data.course);
        setLessons(data.lessons || []);

        if (data.lessons?.length > 0) {
          setActiveLesson(data.lessons[0]);
        }

        setLoading(false);

        // Fetch user progress (protected)
        const token = localStorage.getItem("token");
        if (token) {
          fetch(`/api/courses/${courseId}/progress`, {
            headers: { Authorization: `Bearer ${token}` },
          })
            .then((r) => r.json())
            .then((p) => {
              if (p.success) {
                setProgressPercent(p.progress);
                setUserProgress(p.lessons || []);
                setEligibleForAssessment(p.eligibleForAssessment);
              }
            });
        }
      });
  }, [courseId, navigate]);

  // =============================
  // Mark lesson complete
  // =============================
  const markLessonComplete = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login");
      return;
    }

    const resp = await fetch(`/api/courses/${courseId}/progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        lessonId: activeLesson.id,
        completed: true,
      }),
    });

    const data = await resp.json();
    if (data.success) {
      setProgressPercent(data.progress);
      setEligibleForAssessment(data.eligibleForAssessment);

      // Refresh lesson list
      const pr = await fetch(`/api/courses/${courseId}/progress`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json());

      if (pr.success) {
        setUserProgress(pr.lessons || []);
      }
    }
  };

  // =============================
  // Check if lesson is completed
  // =============================
  const isCompleted = (lessonId) => {
    return userProgress.some(
      (l) => l.lesson_id === lessonId && l.completed === true
    );
  };

  // =============================
  // Switch lesson
  // =============================
  const onSelectLesson = (lesson) => {
    setActiveLesson(lesson);
    setPlaying(true);
  };

  if (loading) return <div className="p-8 text-white">Loading course...</div>;

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-6 bg-black min-h-screen">

      {/* LEFT: MAIN PLAYER + CONTENT */}
      <div className="lg:col-span-3 bg-white/5 rounded-xl p-4">

        <h1 className="text-2xl font-semibold text-white">{course?.title}</h1>
        <p className="text-gray-400">{course?.description}</p>

        {/* Video Player */}
        <div className="mt-4 rounded-lg overflow-hidden bg-black">
          {activeLesson ? (
            <ReactPlayer
              ref={playerRef}
              url={activeLesson.video_url}
              controls
              playing={playing}
              width="100%"
              height="450px"
            />
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-300">
              Select a lesson
            </div>
          )}
        </div>

        {/* LESSON CONTENT */}
        {activeLesson && (
          <div className="mt-6 p-5 bg-gray-800 rounded-lg text-white">
            <h2 className="text-xl font-semibold">{activeLesson.title}</h2>

            <div
              className="prose prose-invert mt-2"
              dangerouslySetInnerHTML={{
                __html: activeLesson.content || "<p>No notes available</p>",
              }}
            />

            {activeLesson.resource_url && (
              <div className="mt-4">
                <a
                  href={activeLesson.resource_url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-gradient-to-r from-red-600 to-blue-700 text-white rounded-lg"
                >
                  Open PDF Resource
                </a>
              </div>
            )}

            {/* Mark complete */}
            <button
              onClick={markLessonComplete}
              className="mt-5 px-4 py-2 bg-green-600 rounded-lg text-white"
            >
              Mark as Completed
            </button>

            {/* Eligibility info */}
            {eligibleForAssessment ? (
              <p className="text-green-400 mt-3 text-sm">
                You are eligible for assessment.
              </p>
            ) : (
              <p className="text-yellow-400 mt-3 text-sm">
                Complete all lessons to unlock assessment.
              </p>
            )}
          </div>
        )}
      </div>

      {/* RIGHT: LESSON LIST + PROGRESS */}
      <aside className="bg-white/5 rounded-xl p-4">

        <h3 className="text-white font-semibold">Course Progress</h3>
        <div className="w-full h-2 bg-gray-700 mt-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-red-600 to-blue-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-gray-300 mt-1">
          {progressPercent}% completed
        </p>

        {/* Lesson list */}
        <h3 className="text-white font-semibold mt-6 mb-3">Lessons</h3>

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
          {lessons.map((ls) => (
            <div
              key={ls.id}
              onClick={() => onSelectLesson(ls)}
              className={`p-3 rounded-md cursor-pointer flex justify-between items-center ${
                activeLesson?.id === ls.id ? "bg-white/10" : "bg-transparent"
              }`}
            >
              <div>
                <p className="text-white text-sm font-medium">
                  {ls.position}. {ls.title}
                </p>
                <p className="text-gray-400 text-xs">{ls.duration || ""}</p>
              </div>

              {isCompleted(ls.id) ? (
                <span className="text-green-400 text-xs">✓</span>
              ) : (
                <span className="text-gray-400 text-xs">•</span>
              )}
            </div>
          ))}
        </div>

        {/* ASSESSMENT LOCK STATUS */}
        <div className="mt-5 p-3 rounded-md bg-gray-800">
          {eligibleForAssessment ? (
            <p className="text-green-400 text-sm">
              ✔ Learning completed — you can take the assessment.
            </p>
          ) : (
            <p className="text-yellow-400 text-sm">
              ✖ Complete all lessons before assessment becomes available.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
