import React, { useState, useEffect, useRef } from "react";
import { Download } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { startOfToday, format, parse, eachDayOfInterval, endOfMonth, add, isSameMonth, isToday, getDay } from "date-fns";
import "swiper/css";
import "swiper/css/pagination";

export default function LatestPage() {
  const [activeTab, setActiveTab] = useState("notices");
  const [calendarDate, setCalendarDate] = useState(startOfToday());
  const tickerRef = useRef(null);
  const upcomingSwiperRef = useRef(null);
  const testingSwiperRef = useRef(null);

  // Date functions for calendar
  const today = startOfToday();
  const [currMonth, setCurrMonth] = useState(() => format(today, "MMM-yyyy"));
  let firstDayOfMonth = parse(currMonth, "MMM-yyyy", new Date());

  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  
  const daysInMonth = eachDayOfInterval({
    start: firstDayOfMonth,
    end: endOfMonth(firstDayOfMonth),
  });

  const colStartClasses = [
    "",
    "col-start-2",
    "col-start-3",
    "col-start-4",
    "col-start-5",
    "col-start-6",
    "col-start-7",
  ];

  const getPrevMonth = () => {
    const firstDayOfPrevMonth = add(firstDayOfMonth, { months: -1 });
    setCurrMonth(format(firstDayOfPrevMonth, "MMM-yyyy"));
  };

  const getNextMonth = () => {
    const firstDayOfNextMonth = add(firstDayOfMonth, { months: 1 });
    setCurrMonth(format(firstDayOfNextMonth, "MMM-yyyy"));
  };

  // PDF download handler
  const handleDownloadPDF = (item) => {
    // Create a temporary anchor element
    const link = document.createElement('a');
    
    // Set the PDF URL and download attributes
    link.href = item.pdfUrl;
    link.download = `${item.title}.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    
    // Append to body, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Data arrays with PDF information
  const currentNotices = [
    { 
      id: 101, 
      title: "Q4 Product Roadmap", 
      description: "Developers must attend roadmap review.", 
      date: "2023-11-15", 
      icon: "📅",
      pdfUrl: "/pdfs/q4-product-roadmap.pdf"
    },
    { 
      id: 102, 
      title: "Security Updates", 
      description: "Complete training module by Nov 30.", 
      date: "2023-11-10", 
      icon: "🔒",
      pdfUrl: "/pdfs/security-updates.pdf"
    },
    { 
      id: 103, 
      title: "Beta Testing Guide", 
      description: "Updated guidelines available.", 
      date: "2023-11-05", 
      icon: "📋",
      pdfUrl: "/pdfs/beta-testing-guide.pdf"
    },
    { 
      id: 104, 
      title: "Holiday Notice", 
      description: "Office closed on state holiday.", 
      date: "2023-12-25", 
      icon: "🎉",
      pdfUrl: "/pdfs/holiday-notice.pdf"
    },
  ];

  const manuals = [
    { 
      id: 201, 
      title: "CCTNS Manual", 
      description: "Comprehensive guide to CCTNS.", 
      date: "2023-09-10", 
      icon: "📘",
      pdfUrl: "/pdfs/cctns-manual.pdf"
    },
    { 
      id: 202, 
      title: "ICJS Manual", 
      description: "Reference manual for ICJS platform.", 
      date: "2023-09-20", 
      icon: "📖",
      pdfUrl: "/pdfs/icjs-manual.pdf"
    },
    { 
      id: 203, 
      title: "Cybersecurity Handbook", 
      description: "Secure policing online.", 
      date: "2023-10-05", 
      icon: "🔐",
      pdfUrl: "/pdfs/cybersecurity-handbook.pdf"
    },
  ];

  const archives = [
    { 
      id: 301, 
      title: "2022 Annual Report", 
      description: "Performance report of 2022.", 
      date: "2022-12-31", 
      icon: "📊",
      pdfUrl: "/pdfs/2022-annual-report.pdf"
    },
    { 
      id: 302, 
      title: "Old Training Schedule", 
      description: "Archived training events.", 
      date: "2022-08-15", 
      icon: "🗂",
      pdfUrl: "/pdfs/old-training-schedule.pdf"
    },
    { 
      id: 303, 
      title: "Previous Security Guidelines", 
      description: "Outdated but useful reference.", 
      date: "2021-05-22", 
      icon: "📑",
      pdfUrl: "/pdfs/previous-security-guidelines.pdf"
    },
  ];

  const upcomingApps = [
    { id: 1, title: "PRISMA Portal", description: "Next-gen dashboard for analytics with AI-powered insights and predictive modeling capabilities.", date: "2023-12-15", image: "/images/prisma2.jpeg", color: "#ef4444" },
    { id: 2, title: "eSakshya", description: "Platform for process recording of various events for the implementation of new criminal laws across country.", date: "2024-01-10", image: "/images/esakshya.png", color: "#3b82f6" },
    { id: 3, title: "eSign", description: "Digital signature platform for Punjab Police services, including Public Grievance system.", date: "2024-02-20", image: "/images/esign2.png", color: "#f59e0b" },
  ];

  const testingApps = [
    { id: 4, title: "Prisma Portal", description: "AI-powered financial analysis tool for personal and business finance management.", date: "2023-11-30", image: "/images/prisma2.jpeg", color: "#8b5cf6" },
    { id: 5, title: "eSign Beta", description: "Next generation digital signature platform with enhanced security features.", date: "2023-12-05", image: "/images/esign.png", color: "#10b981" },
  ];

  const upcomingCourses = [
    { 
      id: 1, 
      title: "Advanced Cybersecurity", 
      date: "2023-12-10", 
      type: "course",
      duration: "2 weeks",
      instructor: "Security Team",
      status: "upcoming",
      color: "#3b82f6"
    },
    { 
      id: 2, 
      title: "PRISMA Portal Training", 
      date: "2023-12-18", 
      type: "course",
      duration: "3 days",
      instructor: "Tech Team",
      status: "upcoming",
      color: "#ef4444"
    },
    { 
      id: 3, 
      title: "eSakshya Certification", 
      date: "2024-01-05", 
      type: "assessment",
      duration: "4 hours",
      instructor: "Exam Board",
      status: "upcoming",
      color: "#10b981"
    },
  ];

  // Ticker effect
  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;

    let scrollAmount = 0;
    const step = 1;
    const interval = 40;
    let paused = false;

    const scrollTicker = () => {
      if (!paused) {
        scrollAmount += step;
        if (scrollAmount >= el.scrollHeight / 2) {
          scrollAmount = 0;
          el.scrollTop = 0;
        } else {
          el.scrollTop = scrollAmount;
        }
      }
    };

    const id = setInterval(scrollTicker, interval);

    const handleMouseEnter = () => (paused = true);
    const handleMouseLeave = () => (paused = false);

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearInterval(id);
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [activeTab]);

  // Swiper hover handlers
  const handleMouseEnter = (swiperRef) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleMouseLeave = (swiperRef) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  const renderTickerItems = (items) => {
    const doubled = items.concat(items);
    return doubled.map((item, i) => (
      <div
        key={`${item.id}-${i}`}
        className="group flex gap-3 items-start p-3 border-b border-white/10 hover:bg-white/10 hover:scale-[1.02] hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 cursor-pointer"
        onClick={() => handleDownloadPDF(item)}
      >
        <div className="text-xl md:text-2xl w-8 md:w-10 text-center text-gray-300 transition-colors duration-300 group-hover:text-yellow-400">
          {item.icon}
        </div>
        <div className="flex-1 transition-colors duration-300">
          <div className="flex justify-between items-start gap-4">
            <h4 className="font-semibold text-sm md:text-base text-white transition-colors duration-300 group-hover:text-yellow-400">
              {item.title}
            </h4>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 transition-colors duration-300 group-hover:text-yellow-400">
                {item.date}
              </span>
              <Download className="w-4 h-4 text-gray-400 transition-colors duration-300 group-hover:text-yellow-400 group-hover:scale-110" />
            </div>
          </div>
          <p className="text-xs md:text-sm text-gray-300 mt-1 transition-colors duration-300 group-hover:text-yellow-400">
            {item.description}
          </p>
        </div>
      </div>
    ));
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <section
        className="about-hero text-white py-12 text-center"
        style={{ backgroundColor: "#000715" }}
      >
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-yellow-400">Latest Updates</h1>
          <p className="text-sm md:text-lg text-gray-300">Stay informed — notices, manuals and archived reports.</p>
        </div>
      </section>
      
      {/* Background blur effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-48 md:w-72 h-48 md:h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-20 w-48 md:w-72 h-48 md:h-72 bg-yellow-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 w-full mx-auto px-4 sm:px-6 py-10 md:py-4">
        {/* Main container with flex layout */}
        <div className="flex lg:flex-row gap-6 md:gap-8">
          
          {/* Left Side - Calendar Div */}
          <div className="lg:w-1/4">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4 md:p-6 sticky top-4">
              <h2 className="text-lg md:text-xl font-semibold text-yellow-400 mb-4">Training Calendar</h2>
              
              {/* Calendar Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button 
                  onClick={getPrevMonth}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h3 className="font-semibold text-white">
                  {format(firstDayOfMonth, "MMMM yyyy")}
                </h3>
                <button 
                  onClick={getNextMonth}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {days.map((day, idx) => (
                  <div key={idx} className="text-center text-xs font-semibold text-gray-400 py-1">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {daysInMonth.map((day, idx) => {
                  const dayClasses = [
                    "h-8",
                    "flex",
                    "items-center",
                    "justify-center",
                    "text-xs",
                    "rounded-lg",
                    "transition-colors",
                    isToday(day) ? "bg-yellow-500 text-black font-bold" : "",
                    !isToday(day) && isSameMonth(day, today) ? "text-white hover:bg-white/20" : "",
                    !isSameMonth(day, today) ? "text-gray-500 hover:bg-white/10" : "",
                    colStartClasses[getDay(day)]
                  ].join(" ");

                  return (
                    <div key={idx} className={dayClasses}>
                      {format(day, "d")}
                    </div>
                  );
                })}
              </div>

              {/* Upcoming Courses & Assessments */}
              <div className="mt-6 border-t rounded-lg border-white/10 pt-4">
                <h2 className="text-lg md:text-xl font-semibold text-yellow-400 mb-4">Upcoming Events</h2>
                <div className="space-y-3">
                  {upcomingCourses.map((course) => (
              <div 
                key={course.id}
                className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 border-l-4 border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/20 group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-white text-sm group-hover:text-yellow-300 transition-colors">
                    {course.title}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    course.type === 'course' 
                      ? 'bg-blue-500/20 text-blue-300' 
                      : 'bg-green-500/20 text-green-300'
                  }`}>
                    {course.type}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-4 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{course.date}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{course.duration}</span>
                  </div>
                </div>

                <div className="mt-3 flex justify-between items-center">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    course.status === 'upcoming' 
                      ? 'bg-green-500/20 text-green-300' 
                      : 'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {course.status === 'upcoming' ? 'Starting Soon' : 'In Progress'}
                  </span>
                  <button className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg transition-colors text-white">
                    View Details
                  </button>
                </div>
              </div>

                  ))}
                </div>

                {/* View All Button */}
                <div className="mt-4 pt-4 rounded-lg border-t border-white/10">
                  <button className="w-full py-2 bg-gradient-to-r from-red-600 to-blue-700 hover:from-red-700 hover:to-blue-800 text-white rounded-lg transition-all duration-300 transform hover:scale-[1.02] font-semibold text-sm">
                    View All Courses & Assessments
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - All Content Sections */}
          <div className="lg:w-3/4 space-y-6 md:space-y-8">
            {/* Notices/Manuals/Archives Ticker */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden">
              <div className="flex space-x-2 bg-white/10 p-2 md:p-3 overflow-x-auto scrollbar-hide">
                {["notices", "manuals", "archives"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 text-lg py-2 px-2 rounded-md font-medium capitalize whitespace-nowrap transition-all duration-300 ${
                      activeTab === tab
                        ? "bg-gradient-to-r from-red-600 to-blue-700 text-white"
                        : "text-gray-300 hover:text-yellow-400 bg-gray-800"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-3 md:p-4 bg-gray-800" style={{ height: 360 }}>
                <div ref={tickerRef} className="overflow-y-hidden h-full">
                  {activeTab === "notices" && renderTickerItems(currentNotices)}
                  {activeTab === "manuals" && renderTickerItems(manuals)}
                  {activeTab === "archives" && renderTickerItems(archives)}
                </div>
              </div>

              <div className="p-2 md:p-3 border-t border-white/10 bg-white/5 text-center text-[10px] md:text-xs text-gray-400 bg-gray-800">
                Click any item to download PDF
              </div>
            </div>

            {/* Upcoming Releases Section */}
            <section 
              className="bg-gray-800 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4 md:p-6 shadow-xl hover:shadow-2xl transition-shadow"
              onMouseEnter={() => handleMouseEnter(upcomingSwiperRef)}
              onMouseLeave={() => handleMouseLeave(upcomingSwiperRef)}
            >
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <h3 className="font-semibold leading-none tracking-tight text-white">Upcoming Releases</h3>
                <span className="text-xs md:text-sm text-gray-400">{upcomingApps.length} items</span>
              </div>
              <Swiper
                ref={upcomingSwiperRef}
                modules={[Autoplay, Pagination]}
                autoplay={{ 
                  delay: 2500,
                  disableOnInteraction: false
                }}
                loop
                spaceBetween={16}
                pagination={{ clickable: true }}
                breakpoints={{
                  640: { slidesPerView: 1 },
                  1024: { slidesPerView: 2 },
                  1280: { slidesPerView: 3 },
                }}
              >
                {upcomingApps.map((app) => (
                  <SwiperSlide key={app.id}>
                    <div
                      className="rounded-lg overflow-hidden h-full shadow-lg flex flex-col bg-black/30 border border-white/10 transform transition-transform duration-300 hover:scale-105 hover:shadow-yellow-400/30 hover:shadow-xl"
                      style={{ borderTop: `4px solid ${app.color}` }}
                    >
                      <div className="h-32 md:h-44 w-full bg-gray-900 flex items-center justify-center overflow-hidden">
                        <img src={app.image} alt={app.title} className="object-cover h-full w-full" />
                      </div>
                      <div className="p-3 md:p-4 flex-1 flex flex-col">
                        <h3 className="font-semibold text-sm md:text-base text-white">{app.title}</h3>
                        <p className="text-xs md:text-sm text-gray-300 mt-2 line-clamp-3">{app.description}</p>
                        <div className="mt-auto flex items-center justify-between text-[10px] md:text-xs text-gray-400 pt-2 md:pt-3">
                          <span>Release: {app.date}</span>
                          <span className="px-2 py-[2px] md:py-1 rounded-full text-white text-[10px] md:text-[11px]" style={{ backgroundColor: app.color }}>
                            Upcoming
                          </span>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </section>

            {/* Testing Section */}
            <section 
              className="bg-gray-800 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4 md:p-6 shadow-xl hover:shadow-2xl transition-shadow"
              onMouseEnter={() => handleMouseEnter(testingSwiperRef)}
              onMouseLeave={() => handleMouseLeave(testingSwiperRef)}
            >
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <h3 className="font-semibold leading-none tracking-tight text-white">Currently in Testing</h3>
                <span className="text-xs md:text-sm text-gray-400">{testingApps.length} items</span>
              </div>
              <Swiper
                ref={testingSwiperRef}
                modules={[Autoplay, Pagination]}
                autoplay={{ 
                  delay: 2500,
                  disableOnInteraction: false
                }}
                loop
                spaceBetween={16}
                pagination={{ clickable: true }}
                breakpoints={{
                  640: { slidesPerView: 1 },
                  1024: { slidesPerView: 2 },
                  1280: { slidesPerView: 3 },
                }}
              >
                {testingApps.map((app) => (
                  <SwiperSlide key={app.id}>
                    <div
                      className="rounded-lg overflow-hidden h-full shadow-lg flex flex-col bg-black/30 border border-white/10 transform transition-transform duration-300 hover:scale-105 hover:shadow-yellow-400/30 hover:shadow-xl"
                      style={{ borderTop: `4px solid ${app.color}` }}
                    >
                      <div className="h-32 md:h-44 w-full bg-gray-900 flex items-center justify-center overflow-hidden">
                        <img src={app.image} alt={app.title} className="object-cover h-full w-full" />
                      </div>
                      <div className="p-3 md:p-4 flex-1 flex flex-col">
                        <h3 className="font-semibold text-sm md:text-base text-white">{app.title}</h3>
                        <p className="text-xs md:text-sm text-gray-300 mt-2 line-clamp-3">{app.description}</p>
                        <div className="mt-auto flex items-center justify-between text-[10px] md:text-xs text-gray-400 pt-2 md:pt-3">
                          <span>Testing Until: {app.date}</span>
                          <span className="px-2 py-[2px] md:py-1 rounded-full text-white text-[10px] md:text-[11px]" style={{ backgroundColor: app.color }}>
                            Testing
                          </span>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}