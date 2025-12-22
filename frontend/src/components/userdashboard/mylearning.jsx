import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Bell, Menu, Search, BookOpen, CheckCircle, Clock, Star, Calendar, Trophy, LogOut } from "lucide-react";
import { GraduationCap, Target, Award } from 'lucide-react';
import ReactPlayer from "react-player";
import './styles/mylearning.css';

// Loading Spinner
const LoadingSpinner = () => (
  <div className="loading-spinner-container bg-black text-white">
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, duration: 0.8 }}
      className="loading-spinner-content"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="loading-spinner-icon-wrapper"
      >
        <GraduationCap className="loading-spinner-icon text-yellow-400" />
      </motion.div>
      <motion.h2 className="loading-spinner-title text-yellow-400">Officer's Dashboard</motion.h2>
      <motion.p className="loading-spinner-text text-gray-300">loading...</motion.p>
    </motion.div>
  </div>
);

// Stat Card
const StatCard = ({ title, value, icon: Icon, color, change, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6 }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className="stat-card bg-white/5 backdrop-blur-md border border-white/20 text-white relative overflow-hidden"
  >
    <div className="stat-card-content p-4 bg-gray-800">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold leading-none tracking-tight text-base text-gray-400">{title}</h3>
          <p className="text-3xl font-semibold text-white">{value}</p>
          <p className="text-sm text-gray-400 mt-1">{change}</p>
        </div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-xl  shadow-lg"
        >
          <Icon className=" text-yellow-400 w-6 h-6" />
        </motion.div>
      </div>
    </div>
  </motion.div>
);

// Sidebar
const Sidebar = ({ activeTab, setActiveTab, setSidebarOpen, officer, handleLogout }) => {
  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="sidebar-container bg-black border-r border-white/10 text-white lg:translate-x-0 lg:static lg:inset-0 flex flex-col"
    >
      {/* Header */}
      <div className="sidebar-header flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-red-600 to-blue-700 rounded-xl">
            <img src="/images/logoo.png" alt="Punjab Police Logo" className="w-8 h-8" />
          </div>
          <div>
            <span className="text-yellow-400 font-bold">Officer Dashboard</span>
            <p className="text-gray-400 text-sm">Punjab Police</p>
          </div>
        </div>
        <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400">✖</button>
      </div>

      {/* Navigation */}
      <nav className="mt-4 p-4 flex flex-col gap-2 border-b border-gray-700 flex-1">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: Target },
          { id: 'officer-details', label: 'Officer Details', icon: User },
          { id: 'calendar', label: 'Calendar', icon: Calendar },
          { id: 'achievements', label: 'Achievements', icon: Award },
          { id: 'course-player', label: 'Course Player', icon: BookOpen }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
            className={`flex items-center gap-3 px-2 py-4 rounded-xl transition ${
              activeTab === item.id
                ? 'bg-gradient-to-r from-red-600 to-blue-700 text-white shadow-lg'
                : 'bg-gray-700'
            }`}
          >
            <item.icon className="w-5 h-5 text-yellow-400" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Profile + Logout (always visible) */}
      <div className="p-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
          <div className="flex items-center gap-2 p-2 rounded-xl bg-gradient-to-r from-red-600 to-blue-700">
            <User className="text-white w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-400">
              {officer?.rank || "Rank"}{" "}
              <span className="text-yellow-400">{officer?.name || "Officer"}</span>
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-blue-700 px-3 py-2 rounded-lg font-semibold"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </motion.div>
  );
};

// Header
const Header = ({ searchQuery, setSearchQuery, setSidebarOpen, officer, handleLogout }) => (
  <motion.header
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ type: "spring", stiffness: 300, damping: 30 }}
    className="header-container bg-black border-b border-white/10 text-white"
  >
    <div className="flex justify-between items-center p-4">
      <div className="flex items-center gap-4">
        <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-300">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10">
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="header-notification-button"
            style={{ color: 'white', backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
          >
            <Bell className="w-5 h-5 text-yellow-400" />
            <span className="header-notification-badge" style={{ backgroundColor: '#dc2626' }}></span>
          </motion.button>
        </button>
      </div>
    </div>
    
  </motion.header>
);

// Dashboard Component (now accepts props for starting course and enrolled lists)
const Dashboard = ({ officer, onStartLearning, enrolledCoursesDetailed, enrolledCourses }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="dashboard-container"
  >
    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="dashboard-header"
    >
      <div>
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="font-semibold text-gray-200"
        >
          Welcome back, {officer?.rank || "Officer"} {officer?.name || ""} 👋
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-1xl text-white"
        >
          Continue your learning journey and achieve your goals
        </motion.p>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="dashboard-last-login"
      >
        <p className="dashboard-last-login-label text-white">Last login</p>
        <p className="dashboard-last-login-time text-white">Today, 09:30 AM</p>
      </motion.div>
    </motion.div>

    {/* Stats Section */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="dashboard-stats-grid"
    >
      <StatCard
        title="Enrolled Programs"
        value={enrolledCourses?.length || "0"}
        icon={BookOpen}
        color="from-blue-500 to-blue-600"
        change="+1 this month"
        delay={0.6}
      />
      <StatCard
        title="Completed"
        value="1"
        icon={CheckCircle}
        color="from-green-500 to-green-600"
        change="In progress"
        delay={0.7}
      />
      <StatCard
        title="Hours Learned"
        value="42"
        icon={Clock}
        color="from-amber-500 to-orange-600"
        change="+5 this week"
        delay={0.8}
      />
      <StatCard
        title="Avg. Rating"
        value="4.5"
        icon={Star}
        color="from-purple-500 to-pink-600"
        change="Good"
        delay={0.9}
      />
    </motion.div>

    {/* Deadlines + Streak */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0 }}
      className="dashboard-deadlines-card-body flex flex-col md:flex-row gap-4 w-full"
    >
      {/* MY LEARNING SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-6 mt-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10"
      >
        <h2 className="text-2xl font-bold text-white mb-4">My Learning</h2>

        {enrolledCourses?.length === 0 ? (
          <p className="text-gray-400">You have not enrolled in any courses yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {enrolledCoursesDetailed.map((course) => (
              <motion.div
                key={course.id}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="rounded-xl overflow-hidden bg-white/10 border border-white/20 shadow-lg"
              >
                {/* Course Image */}
                <div className="h-40 w-full overflow-hidden">
                  <img
                    src={`http://localhost:5000/public/images/${course.img}`}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  
                  {/* Category */}
                  <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-md">
                    {course.category}
                  </span>

                  <h3 className="text-lg font-semibold text-white mt-2">{course.title}</h3>

                  <p className="text-gray-400 text-sm mt-1">
                    {course.description?.length > 70
                      ? course.description.substring(0, 70) + "..."
                      : course.description}
                  </p>

                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-gray-300">{course.duration}</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${course.progress || 0}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-gradient-to-r from-red-600 to-blue-700"
                      ></motion.div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {course.progress || 0}% completed
                    </p>
                  </div>

                  {/* Start / Resume Button */}
                  <button
                    className="w-full mt-4 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-red-600 to-blue-700 hover:opacity-90 transition"
                    onClick={() => onStartLearning(course.id)}
                  >
                    {course.progress > 0 ? "Resume Learning" : "Start Learning"}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Deadlines */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3 }}
        className="dashboard-deadlines-streak-section"
      >
        {/* <div className="rounded-xl border bg-card text-card-foreground shadow rounded-2xl bg-gray-800 border-gray-700">
          <div className="rounded-xl bg-gray-800 border-gray-700 px-6 py-3 ">
            <h2 className=" text-white dashboard-card-title">Upcoming Deadlines</h2>
          </div>
          <div className="dashboard-deadlines-card-body flex flex-col md:flex-row gap-4 w-full">
            <div className="p-6 rounded-xl border bg-card text-card-foreground shadow rounded-2xl bg-gray-800 border-gray-700">
              <div className="dashboard-deadline-item-content">
                <div className="dashboard-deadline-icon-bg">
                  <Calendar className="text-yellow-400" />
                </div>
                <div className="dashboard-deadline-details">
                  <h3 className="dashboard-deadline-title text-white">
                    CCTNS Final Assessment
                  </h3>
                  <p className="dashboard-deadline-date text-white">
                    Due: Feb 15, 2024
                  </p>
                  <div className="dashboard-deadline-footer">
                    <span className="dashboard-deadline-days-left text-white">
                      2 days left
                    </span>
                    <button className="dashboard-deadline-button bg-gradient-to-r from-red-600 to-blue-700 text-white">
                      Start Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border bg-card text-card-foreground shadow rounded-2xl bg-gray-800 border-gray-700">
              <div className="dashboard-deadline-item-content">
                <div className="dashboard-deadline-icon-bg ">
                  <Trophy className="text-yellow-400" />
                </div>
                <div className="dashboard-deadline-details">
                  <h3 className="dashboard-deadline-title text-white">
                    Khoj App Quiz
                  </h3>
                  <p className="dashboard-deadline-date text-white">
                    Due: Feb 20, 2024
                  </p>
                  <div className="dashboard-deadline-footer">
                    <span className="dashboard-deadline-days-left text-white">
                      7 days left
                    </span>
                    <button className="dashboard-deadline-button bg-gradient-to-r from-red-600 to-blue-700 text-white p-2">
                      Review
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        {/* Learning Streak */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4 }}
          className=" mt-4 bg-gray-800 border-gray-700 p-6 rounded-xl"
        >
          <h3 className="dashboard-learning-streak-title text-white">Learning Streak</h3>
          <p className="dashboard-learning-streak-text">
            You've learned for 7 days in a row!
          </p>
          <div className="dashboard-learning-streak-days">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <motion.div
                key={day}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5 + day * 0.1 }}
                className="dashboard-learning-streak-day-item mr-2"
              >
                <CheckCircle className="dashboard-learning-streak-day-icon" />
              </motion.div>
            ))}
          </div>
          <motion.button
            // whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="dashboard-learning-streak-button"
          >
            Keep Going
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  </motion.div>
);

// Achievements Component (placeholder)
const Achievements = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="achievements-container">
    <h1 className="font-semibold text-gray-200">Achievements</h1>
    <p className="achievements-subtitle text-white">Your earned awards will appear here.</p>
  </motion.div>
);

// =============================
// COURSE PLAYER COMPONENT
// =============================
const CoursePlayer = ({ courseId }) => {
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);

  const [progressPercent, setProgressPercent] = useState(0);
  const [userProgress, setUserProgress] = useState([]);
  const [eligibleForAssessment, setEligibleForAssessment] = useState(false);

  useEffect(() => {
    if (!courseId) return;

    // Fetch course details
    fetch(`/api/courses/${courseId}/details`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setCourse(data.course);
          setLessons(data.lessons || []);
          setActiveLesson(data.lessons?.[0] || null);
        }
      });

    // Fetch progress (protected)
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
  }, [courseId]);

  // Mark lesson complete
  const markComplete = async () => {
    if (!activeLesson) return;
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to track progress.");
      return;
    }

    await fetch(`/api/courses/${courseId}/progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        lessonId: activeLesson.id,
        completed: true
      })
    });

    const p = await fetch(`/api/courses/${courseId}/progress`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then((r) => r.json());

    if (p.success) {
      setUserProgress(p.lessons);
      setProgressPercent(p.progress);
      setEligibleForAssessment(p.eligibleForAssessment);
    }
  };

  const isCompleted = (lid) =>
    userProgress.some((l) => l.lesson_id === lid && l.completed === true);

  if (!courseId) {
    return <p className="text-white p-6">Select a course from My Learning.</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-6 bg-black min-h-screen">

      {/* Main Player */}
      <div className="lg:col-span-3 bg-white/5 rounded-xl p-4">
        <h1 className="text-2xl font-bold text-white">{course?.title}</h1>
        <p className="text-gray-400">{course?.description}</p>

        <div className="mt-4 rounded-lg overflow-hidden bg-black">
          {activeLesson ? (
            <ReactPlayer
              url={activeLesson.video_url}
              controls
              playing
              width="100%"
              height="420px"
            />
          ) : (
            <p className="text-gray-300 p-8">Select a lesson.</p>
          )}
        </div>

        {/* Lesson content */}
        {activeLesson && (
          <div className="mt-6 p-5 bg-gray-800 rounded-lg text-white">
            <h2 className="text-xl font-semibold">{activeLesson.title}</h2>

            <div
              className="prose prose-invert mt-2"
              dangerouslySetInnerHTML={{
                __html: activeLesson.content || "<p>No content available</p>",
              }}
            />

            {/* PDF Resource */}
            {activeLesson.resource_url && (
              <a
                href={activeLesson.resource_url}
                target="_blank"
                rel="noreferrer"
                className="block mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-blue-700 text-white"
              >
                Open PDF Resource
              </a>
            )}

            {/* Mark Complete */}
            <button
              onClick={markComplete}
              className="mt-4 px-4 py-2 bg-green-600 rounded-lg text-white"
            >
              Mark as Completed
            </button>

            {!eligibleForAssessment ? (
              <p className="text-yellow-400 mt-2 text-sm">
                Complete all lessons to unlock assessment.
              </p>
            ) : (
              <p className="text-green-400 mt-2 text-sm">
                You have completed all lessons.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Sidebar lessons */}
      <aside className="bg-white/5 rounded-xl p-4">
        <h3 className="text-white font-semibold">Course Progress</h3>
        <div className="w-full h-2 bg-gray-700 mt-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-red-600 to-blue-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-gray-300 text-xs mt-1">{progressPercent}% completed</p>

        <h3 className="text-white font-semibold mt-6 mb-2">Lessons</h3>

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
          {lessons.map((ls) => (
            <div
              key={ls.id}
              onClick={() => setActiveLesson(ls)}
              className={`p-3 rounded-md cursor-pointer flex justify-between items-center ${
                activeLesson?.id === ls.id ? "bg-white/10" : ""
              }`}
            >
              <p className="text-white text-sm">{ls.position}. {ls.title}</p>
              {isCompleted(ls.id) ? (
                <span className="text-green-400 text-xs">✓</span>
              ) : (
                <span className="text-gray-400 text-xs">•</span>
              )}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};

// Officer Details Component
const OfficerDetails = ({ officer }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="m-6 p-6 officer-details-container border border-gray-700 rounded-xl bg-gray-800"
  >
    <h3 className="font-semibold text-gray-200">Officer Details</h3>

    <form className="officer-details-form">
      <div className="form-group">
        <label class="text-white" >Name</label>
        <input type="text" value={officer?.name || ""} readOnly />
      </div>

      <div className="form-group">
        <label class="text-white">Rank</label>
        <input type="text" value={officer?.rank || ""} readOnly />
      </div>

      <div className="form-group">
        <label class="text-white">Belt No</label>
        <input type="text" value={officer?.belt || ""} readOnly />
      </div>

      <div className="form-group">
        <label class="text-white">Email</label>
        <input type="text" value={officer?.email || ""} readOnly />
      </div>

      <div className="form-group">
        <label class="text-white">Mobile</label>
        <input type="text" value={officer?.mobile || ""} readOnly />
      </div>

      <div className="form-group">
        <label class="text-white">District</label>
        <input type="text" value={officer?.district || ""} readOnly />
      </div>

      <div className="form-group">
        <label class="text-white">Police Station</label>
        <input type="text" value={officer?.policeStation || ""} readOnly />
      </div>
    </form>
  </motion.div>
);

// Calendar Component (placeholder)
const CalendarView = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="calendar-container"
  >
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="calendar-header"
    >
      <div>
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-semibold text-gray-200"
        >
          Learning Calendar
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="calendar-subtitle text-white"
        >
          Plan your learning schedule and track deadlines
        </motion.p>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="calendar-buttons"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="calendar-button mr-4 calendar-button mr-4 bg-gradient-to-r from-red-600 to-blue-700 text-white"
        >
          Today
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="calendar-button mr-4 calendar-button mr-4 bg-gradient-to-r from-red-600 to-blue-700 text-white"
        >
          This Week
        </motion.button>
      </motion.div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="p-6 rounded-xl border bg-card text-card-foreground shadow rounded-2xl bg-gray-800 border-gray-700"
    >
      <div className="calendar-grid-container">
        <div className="calendar-month-view">
          <div className="mb-8">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="calendar-month-title text-white"
            >
              February 2024
            </motion.h2>
            <div className="calendar-weekdays-grid">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="calendar-weekday-item text-white"
                >
                  {day}
                </motion.div>
              ))}
            </div>
            <div className="calendar-days-grid">
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + day * 0.02 }}
                  className={`calendar-day-item ${
                    day === 15 
                      ? 'calendar-day-item-selected' 
                      : 'calendar-day-item-default '
                  }`}
                >
                  {day}
                  {day === 15 && (
                    <div className="calendar-event-dot-red"></div>
                  )}
                  {day === 20 && (
                    <div className="calendar-event-dot-amber"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="calendar-upcoming-events-section"
        >
          <h3 className="calendar-upcoming-events-title text-white">Upcoming Events</h3>
          <div className="calendar-event-list">
            <div className="calendar-event-item stat-card-content p-4 bg-gray-800 border border-gray-700">
              <div className="calendar-event-item-content">
                <div className="calendar-event-icon-bg ">
                  <Calendar className="text-yellow-400" />
                </div>
                <div className="calendar-event-details">
                  <h4 className="calendar-event-title text-white">CCTNS Final Assessment</h4>
                  <p className="calendar-event-date-time text-white">Feb 15, 2024 • 10:00 AM</p>
                  <div className="calendar-event-footer">
                    <span className="calendar-event-days-left text-white">2 days left</span>
                    <button className="dashboard-deadline-button bg-gradient-to-r from-red-600 to-blue-700 text-white">
                      Prepare
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="calendar-event-item stat-card-content p-4 bg-gray-800 border border-gray-700 mt-4">
              <div className="calendar-event-item-content">
                <div className="calendar-event-icon-bg ">
                  <Trophy className="text-yellow-400" />
                </div>
                <div className="calendar-event-details">
                  <h4 className="calendar-event-title text-white">Khoj App Quiz</h4>
                  <p className="calendar-event-date-time text-white">Feb 20, 2024 • 2:00 PM</p>
                  <div className="calendar-event-footer">
                    <span className="calendar-event-days-left text-white">7 days left</span>
                    <button className="dashboard-deadline-button bg-gradient-to-r from-red-600 to-blue-700 text-white">
                      Review
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="calendar-event-item stat-card-content p-4 bg-gray-800 border border-gray-700 mt-4">
              <div className="calendar-event-item-content">
                <div className="calendar-event-icon-bg ">
                  <BookOpen className="text-yellow-400" />
                </div>
                <div className="calendar-event-details">
                  <h4 className="calendar-event-title text-white">New Criminal Law Module 5</h4>
                  <p className="calendar-event-date-time text-white">Feb 25, 2024 • 3:00 PM</p>
                  <div className="calendar-event-footer">
                    <span className="calendar-event-days-left text-white">12 days left</span>
                    <button className="dashboard-deadline-button bg-gradient-to-r from-red-600 to-blue-700 text-white">
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  </motion.div>
);

// Main App Component
const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [officer, setOfficer] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [enrolledCoursesDetailed, setEnrolledCoursesDetailed] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [activeCourseId, setActiveCourseId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    const userData = localStorage.getItem("user");
    if (userData) {
      setOfficer(JSON.parse(userData));
    }
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:5000/api/courses/my/enrolled", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setEnrolledCoursesDetailed(data.data);
          // also set quick enrolledCourses id list
          const ids = data.data.map(d => d.course_id || d.id || d.courseId || d.id);
          setEnrolledCourses(ids);
        }
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // start learning handler - opens course-player tab and sets active course id
  const handleStartLearning = (courseId) => {
    setActiveCourseId(courseId);
    setActiveTab("course-player");
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard officer={officer} onStartLearning={handleStartLearning} enrolledCoursesDetailed={enrolledCoursesDetailed} enrolledCourses={enrolledCourses} />;
      case 'officer-details': return <OfficerDetails officer={officer} />;
      case 'calendar': return <CalendarView />;
      case 'achievements': return <Achievements />;
      case 'course-player': return <CoursePlayer courseId={activeCourseId} />;
      default: return <Dashboard officer={officer} onStartLearning={handleStartLearning} enrolledCoursesDetailed={enrolledCoursesDetailed} enrolledCourses={enrolledCourses} />;
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="app-container flex h-screen">
      
      {/* Sidebar: fixed width, full height */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 1024) && (
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            setSidebarOpen={setSidebarOpen}
            officer={officer}
            handleLogout={handleLogout}
          />
        )}
      </AnimatePresence>

      {/* Main area: header + content */}
      <div className="main-area">
        {/* Header (only inside main area) */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setSidebarOpen={setSidebarOpen}
          officer={officer}
          handleLogout={handleLogout}
        />

        {/* Content */}
        <main className="main-content bg-black flex-1 overflow-y-auto">
          {renderContent()}
          
          <footer className="px-6 py-8 text-center text-xs text-gray-400 border-t border-gray-700">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img src= './images/logoo.png' alt="Punjab Police Logo" className="w-6 h-6 object-contain" />
            <span>Punjab Police Training Program</span>
          </div>
          <div>&copy; 2025. Developed by IT Wing, Punjab Police. All rights reserved.</div>
        </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
