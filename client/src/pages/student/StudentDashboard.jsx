import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import axios from "axios";

import {
  FaRobot,
  FaProjectDiagram,
  FaComments,
  FaVideo,
  FaBriefcase,
  FaBrain,
  FaUserFriends,
  FaUsers,
  FaBook,
  FaGraduationCap,
  FaBuilding,
  FaUser,
  FaSignOutAlt,
  FaPlay,
  FaCalendarAlt,
  FaBullhorn,
  FaLightbulb,
} from "react-icons/fa";

import NotificationBell from "../../components/notification/NotificationBell";

/* ------------------------------------------------------------------ */
/*  Design tokens                                                       */
/*  ink #0E1A33 · bridge #2457F5 · sky #E6EDFF · paper #F4F6FB          */
/*  amber #FFB020 (used once, for the BridgeAI tile) · mint #12B981     */
/*  Type: Bricolage Grotesque (headings) + DM Sans (body)               */
/* ------------------------------------------------------------------ */

const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600&display=swap');
.bc-dash { font-family: 'DM Sans', system-ui, sans-serif; }
.bc-dash .bc-display { font-family: 'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif; letter-spacing: -0.02em; }
`;

/* Every destination that used to live in StudentSidebar */
const MODULES = [
  { to: "/student/bridge-ai", label: "BridgeAI", desc: "Ask anything about code, careers and coursework.", icon: FaRobot, group: "learn", featured: true },
  { to: "/courses", label: "Courses", desc: "Browse every published course.", icon: FaGraduationCap, group: "learn", tone: "bg-[#E6EDFF] text-[#2457F5]" },
  { to: "/course-recommendations", label: "Course picks", desc: "Courses matched to your profile.", icon: FaBook, group: "learn", tone: "bg-[#E3F6EE] text-[#0E8F63]" },
  { to: "/mentor-recommendations", label: "Mentor matches", desc: "Mentors suited to your goals.", icon: FaBrain, group: "learn", tone: "bg-[#F0E8FF] text-[#6B3FD4]" },

  { to: "/student-feed", label: "Feed", desc: "Posts from your campus network.", icon: FaProjectDiagram, group: "connect", tone: "bg-[#E6EDFF] text-[#2457F5]" },
  { to: "/student-chat", label: "Chat", desc: "Message mentors, teachers and alumni.", icon: FaComments, group: "connect", tone: "bg-[#E3F6EE] text-[#0E8F63]" },
  { to: "/student-webinars", label: "Webinars", desc: "Join live sessions and see what's next.", icon: FaVideo, group: "connect", tone: "bg-[#FFE9EE] text-[#D1325A]" },
  { to: "/alumni-mentorship", label: "Alumni mentorship", desc: "Book time with graduates in your field.", icon: FaUserFriends, group: "connect", tone: "bg-[#F0E8FF] text-[#6B3FD4]" },
  { to: "/alumni-recommendations", label: "Alumni matches", desc: "Alumni worth reaching out to.", icon: FaUsers, group: "connect", tone: "bg-[#E6EDFF] text-[#2457F5]" },

  { to: "/student-jobs", label: "Job portal", desc: "Openings posted for students.", icon: FaBriefcase, group: "career", tone: "bg-[#FFF1D6] text-[#B36B00]" },
  { to: "/job-recommendations", label: "Job picks", desc: "Roles that fit your skills.", icon: FaBriefcase, group: "career", tone: "bg-[#E3F6EE] text-[#0E8F63]" },
  { to: "/companies", label: "Companies", desc: "Placement details by company.", icon: FaBuilding, group: "career", tone: "bg-[#E6EDFF] text-[#2457F5]" },
  { to: "/knn-predictor", label: "Career predictor", desc: "See which career path suits you.", icon: FaBrain, group: "career", tone: "bg-[#FFE9EE] text-[#D1325A]" },
];

const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "learn", label: "Learn" },
  { id: "connect", label: "Connect" },
  { id: "career", label: "Career" },
];

const TIPS = [
  "Practice DSA for at least 30 minutes daily.",
  "Build one project every month.",
  "Attend every webinar to improve your skills.",
  "Update your resume regularly.",
  "Apply to internships consistently.",
];

const ANNOUNCEMENTS = [
  "New MERN Stack course published.",
  "AI Career Webinar starts this Saturday.",
  "Placement drive registrations are open.",
  "Weekly coding challenge is now live.",
];

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

/* ------------------------------------------------------------------ */

function Avatar({ profile }) {
  const initial = (profile?.name || "S").trim().charAt(0).toUpperCase();
  if (profile?.profileImage) {
    return (
      <img
        src={profile.profileImage}
        alt=""
        className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
      />
    );
  }
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2457F5] font-bold text-white ring-2 ring-white">
      {initial}
    </span>
  );
}

function ModuleTile({ item }) {
  const Icon = item.icon;

  if (item.featured) {
    return (
      <Link
        to={item.to}
        className="group relative col-span-1 flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#0E1A33] p-6 text-white transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457F5] sm:col-span-2"
      >
        {/* bridge-span motif: two arcs meeting over a deck line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 120"
          className="pointer-events-none absolute -bottom-2 right-0 w-[70%] opacity-30"
          fill="none"
          stroke="#FFB020"
          strokeWidth="2"
        >
          <path d="M0 100 Q100 10 200 100" />
          <path d="M200 100 Q300 10 400 100" />
          <path d="M0 100 H400" />
          {[40, 80, 120, 160, 240, 280, 320, 360].map((x) => (
            <path key={x} d={`M${x} 100 V${100 - Math.sin((x % 200) / 200 * Math.PI) * 62}`} strokeWidth="1" />
          ))}
        </svg>

        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFB020] text-xl text-[#0E1A33]">
          <Icon />
        </span>
        <div className="relative">
          <h3 className="bc-display text-2xl font-bold">{item.label}</h3>
          <p className="mt-1 max-w-xs text-sm text-white/70">{item.desc}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={item.to}
      className="group flex min-h-[190px] flex-col justify-between rounded-[22px] border border-[#E3E8F2] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#2457F5]/40 hover:shadow-[0_14px_30px_-18px_rgba(36,87,245,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457F5]"
    >
      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${item.tone}`}>
        <Icon />
      </span>
      <div>
        <h3 className="bc-display text-lg font-bold text-[#0E1A33]">{item.label}</h3>
        <p className="mt-1 text-sm leading-snug text-slate-500">{item.desc}</p>
      </div>
    </Link>
  );
}

function Panel({ title, action, children, className = "" }) {
  return (
    <section className={`rounded-[28px] border border-[#E3E8F2] bg-white p-6 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="bc-display text-xl font-bold text-[#0E1A33]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */

function StudentDashboard() {
  const token = localStorage.getItem("token");
  const reduceMotion = useReducedMotion();

  const [courses, setCourses] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [profile, setProfile] = useState(null);
  const [filter, setFilter] = useState("all");
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);

  useEffect(() => {
    const load = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [courseRes, webinarRes, profileRes] = await Promise.all([
          axios.get("http://localhost:5000/api/lms/courses", { headers }),
          axios.get("http://localhost:5000/api/webinars", { headers }),
          axios.get("http://localhost:5000/api/profile", { headers }),
        ]);
        setCourses(courseRes.data);
        setWebinars(webinarRes.data);
        setProfile(profileRes.data);
      } catch (error) {
        console.log(error);
      }
    };
    load();
  }, [token]);

  const firstName = (profile?.name || "there").split(" ")[0];
  const enrolled = profile?.isEnrolled && profile?.enrolledCourse;

  const visibleModules = useMemo(
    () => MODULES.filter((m) => filter === "all" || m.group === filter || m.featured && filter === "learn"),
    [filter]
  );

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.05 } },
  };
  const item = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <div className="bc-dash min-h-screen bg-[#F4F6FB] text-[#0E1A33]">
      <style>{FONT_CSS}</style>

      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-[#E3E8F2] bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <Link to="/student-dashboard" className="bc-display text-2xl font-extrabold text-[#0E1A33]">
            Bridge<span className="text-[#2457F5]">Campus</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="text-slate-600" aria-label="Notifications">
              <NotificationBell />
            </span>

            <Link
              to="/student-profile"
              className="flex items-center gap-3 rounded-full py-1 pl-1 pr-3 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2457F5]"
            >
              <Avatar profile={profile} />
              <span className="hidden text-sm font-semibold sm:block">{profile?.name || "Profile"}</span>
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-full border border-[#E3E8F2] px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
            >
              <FaSignOutAlt aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-8">
        {/* Greeting + hero */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <h1 className="bc-display text-4xl font-extrabold sm:text-5xl">
              {greeting()}, {firstName}.
            </h1>
            <p className="mt-2 text-lg text-slate-500">
              Pick up where you left off, or open anything on campus from the tiles below.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {/* Learning hero */}
            <motion.div
              variants={item}
              className="relative overflow-hidden rounded-[32px] bg-[#2457F5] p-8 text-white lg:col-span-2"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[36px] border-white/10"
              />
              <p className="text-sm font-medium text-white/75">
                {enrolled ? "Your course" : "You haven't picked a course yet"}
              </p>
              <h2 className="bc-display mt-1 max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">
                {enrolled ? profile.enrolledCourse : "Choose a learning path to get started"}
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={enrolled ? "/courses" : "/student-home"}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#2457F5] transition hover:bg-[#E6EDFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FaPlay className="text-xs" aria-hidden="true" />
                  {enrolled ? "Continue learning" : "Choose a course"}
                </Link>
                <Link
                  to="/courses"
                  className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Browse courses
                </Link>
              </div>

              <dl className="mt-8 flex gap-10 border-t border-white/20 pt-5">
                <div>
                  <dd className="bc-display text-3xl font-bold">{courses.length}</dd>
                  <dt className="text-sm text-white/70">Published courses</dt>
                </div>
                <div>
                  <dd className="bc-display text-3xl font-bold">{webinars.length}</dd>
                  <dt className="text-sm text-white/70">Webinars scheduled</dt>
                </div>
              </dl>
            </motion.div>

            {/* Tip */}
            <motion.div
              variants={item}
              className="flex flex-col justify-between rounded-[32px] bg-[#0E1A33] p-8 text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#FFB020]">
                <FaLightbulb aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-white/60">Tip for today</p>
                <p className="bc-display mt-2 text-2xl font-bold leading-snug">{tip}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Module tiles */}
        <section className="mt-12" aria-labelledby="explore-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="explore-heading" className="bc-display text-2xl font-extrabold">
              Explore BridgeCampus
            </h2>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter tiles">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457F5] ${
                    filter === f.id
                      ? "bg-[#0E1A33] text-white"
                      : "bg-white text-slate-600 hover:bg-[#E6EDFF]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleModules.map((m) => (
              <ModuleTile key={m.to} item={m} />
            ))}
          </div>
        </section>

        {/* Live content */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Panel
            title="Latest courses"
            className="lg:col-span-2"
            action={
              <Link to="/courses" className="text-sm font-semibold text-[#2457F5] hover:underline">
                See all courses
              </Link>
            }
          >
            {courses.length === 0 ? (
              <p className="rounded-2xl bg-[#F4F6FB] p-5 text-slate-500">
                No courses are published yet. Check back soon.
              </p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {courses.slice(0, 4).map((course) => (
                  <li key={course._id}>
                    <Link
                      to={`/course/${course._id}`}
                      className="flex h-full items-center gap-4 rounded-2xl border border-[#E3E8F2] p-4 transition hover:border-[#2457F5]/40 hover:bg-[#F7F9FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2457F5]"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6EDFF] text-[#2457F5]">
                        <FaBook aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{course.title}</span>
                        <span className="block truncate text-sm text-slate-500">
                          {course.category || "General"}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel
            title="Upcoming webinars"
            action={
              <Link to="/student-webinars" className="text-sm font-semibold text-[#2457F5] hover:underline">
                View all
              </Link>
            }
          >
            {webinars.length === 0 ? (
              <p className="rounded-2xl bg-[#F4F6FB] p-5 text-slate-500">
                No webinars are scheduled right now.
              </p>
            ) : (
              <ul className="space-y-3">
                {webinars.slice(0, 4).map((w) => (
                  <li key={w._id}>
                    <Link
                      to="/student-webinars"
                      className="flex items-center gap-4 rounded-2xl border border-[#E3E8F2] p-4 transition hover:border-[#D1325A]/40 hover:bg-[#FFF8FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D1325A]"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFE9EE] text-[#D1325A]">
                        <FaCalendarAlt aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{w.title}</span>
                        <span className="block text-sm text-slate-500">
                          {w.date ? new Date(w.date).toLocaleDateString() : "Date to be announced"}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="Campus announcements" className="lg:col-span-3">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ANNOUNCEMENTS.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-3 rounded-2xl bg-[#FFF6E0] p-4 text-[#5C3D00]"
                >
                  <FaBullhorn className="mt-1 shrink-0 text-[#B36B00]" aria-hidden="true" />
                  <span className="text-sm font-medium leading-snug">{a}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import axios from "axios";

// import StudentSidebar from "../../components/student/StudentSidebar";
// import RoleTopbar from "../../components/RoleTopbar";

// function StudentDashboard() {
//   const token = localStorage.getItem("token");

//   const [courses, setCourses] = useState([]);
//   const [webinars, setWebinars] = useState([]);
//   const [profile, setProfile] = useState(null);

//   const quotes = [
//     "Consistency beats talent when talent doesn't work hard.",
//     "Build projects. Learn continuously. Stay curious.",
//     "Every expert was once a beginner.",
//     "Code. Learn. Improve. Repeat.",
//     "Small progress every day leads to big success.",
//   ];

//   const tips = [
//     "Practice DSA for at least 30 minutes daily.",
//     "Build one project every month.",
//     "Attend every webinar to improve your skills.",
//     "Update your resume regularly.",
//     "Apply to internships consistently.",
//   ];

//   const announcements = [
//     "🚀 New MERN Stack course published.",
//     "🎥 AI Career Webinar starts this Saturday.",
//     "💼 Placement drive registrations are open.",
//     "🏆 Weekly coding challenge is now live.",
//   ];

//   const [quote] = useState(
//     quotes[Math.floor(Math.random() * quotes.length)]
//   );

//   useEffect(() => {
//     fetchDashboard();
//   }, []);

//   const fetchDashboard = async () => {
//     try {
//       const headers = {
//         Authorization: `Bearer ${token}`,
//       };

//       const [courseRes, webinarRes, profileRes] = await Promise.all([
//         axios.get("http://localhost:5000/api/lms/courses", { headers }),
//         axios.get("http://localhost:5000/api/webinars", { headers }),
//         axios.get("http://localhost:5000/api/profile", { headers }),
//       ]);

//       setCourses(courseRes.data);
//       setWebinars(webinarRes.data);
//       setProfile(profileRes.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-slate-50">

//       <StudentSidebar />

//       <div className="relative flex-1 overflow-hidden">

//         {/* Animated Background */}

//         <div className="absolute inset-0 -z-10">

//           <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-indigo-100" />

//           <motion.div
//             animate={{
//               x: [0, 80, 0],
//               y: [0, -50, 0],
//             }}
//             transition={{
//               duration: 14,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl"
//           />

//           <motion.div
//             animate={{
//               x: [0, -100, 0],
//               y: [0, 60, 0],
//             }}
//             transition={{
//               duration: 16,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-indigo-300/30 blur-3xl"
//           />

//           <div
//             className="absolute inset-0 opacity-[0.05]"
//             style={{
//               backgroundImage: `
//               linear-gradient(to right,#000 1px,transparent 1px),
//               linear-gradient(to bottom,#000 1px,transparent 1px)
//               `,
//               backgroundSize: "60px 60px",
//             }}
//           />

//         </div>

//         <RoleTopbar
//           title="Student Dashboard"
//           color="text-sky-600"
//         />

//         <div className="p-8">

//           {/* HERO */}

//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: .7 }}
//             className="overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 p-10 text-white shadow-2xl"
//           >

//             <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

//               <div>

//                 <p className="uppercase tracking-[5px] text-sky-200">

//                   Welcome Back

//                 </p>

//                 <h1 className="mt-4 text-5xl font-black leading-tight">

//                   Continue Building
//                   <br />
//                   Your Dream Career 🚀

//                 </h1>

//                 <p className="mt-6 max-w-2xl text-lg text-sky-100">

//                   Learn new technologies, attend webinars,
//                   collaborate with mentors and alumni,
//                   and prepare yourself for top product companies.

//                 </p>

//                 <div className="mt-8 flex flex-wrap gap-4">

//                   <button className="rounded-xl bg-white px-7 py-3 font-semibold text-sky-700 transition hover:scale-105">

//                     Continue Learning

//                   </button>

//                   <button className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-semibold backdrop-blur hover:bg-white/20">

//                     Explore Courses

//                   </button>

//                 </div>

//               </div>

//               <div className="grid grid-cols-2 gap-5">

//                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

//                   <div className="text-5xl">📚</div>

//                   <h2 className="mt-4 text-4xl font-black">

//                     {courses.length}

//                   </h2>

//                   <p className="mt-2 text-sky-100">

//                     Published Courses

//                   </p>

//                 </div>

//                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

//                   <div className="text-5xl">🎥</div>

//                   <h2 className="mt-4 text-4xl font-black">

//                     {webinars.length}

//                   </h2>

//                   <p className="mt-2 text-sky-100">

//                     Live Webinars

//                   </p>

//                 </div>

//                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

//                   <div className="text-5xl">🔥</div>

//                   <h2 className="mt-4 text-4xl font-black">

//                     7

//                   </h2>

//                   <p className="mt-2 text-sky-100">

//                     Day Streak

//                   </p>

//                 </div>

//                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

//                   <div className="text-5xl">🏆</div>

//                   <h2 className="mt-4 text-4xl font-black">

//                     12

//                   </h2>

//                   <p className="mt-2 text-sky-100">

//                     Achievements

//                   </p>

//                 </div>

//               </div>

//             </div>

//           </motion.div>

//           {/* My Enrolled Course — reflects the actual course this student registered for */}

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: .6, delay: .1 }}
//             className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
//           >

//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

//               <div className="flex items-center gap-5">

//                 <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 text-3xl text-white">
//                   🎓
//                 </div>

//                 <div>
//                   <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
//                     My Enrolled Course
//                   </p>

//                   <h2 className="mt-1 text-2xl font-bold text-slate-800">
//                     {profile?.isEnrolled && profile?.enrolledCourse
//                       ? profile.enrolledCourse
//                       : "Not enrolled yet"}
//                   </h2>
//                 </div>

//               </div>

//               {!profile?.isEnrolled && (
//                 <a
//                   href="/student-home"
//                   className="rounded-xl bg-sky-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-sky-700"
//                 >
//                   Choose a Course
//                 </a>
//               )}

//             </div>

//           </motion.div>

//           {/* ANALYTICS */}

//           <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

//             {[
//               {
//                 title: "Courses",
//                 value: courses.length,
//                 color: "from-sky-500 to-blue-600",
//                 icon: "📚",
//               },
//               {
//                 title: "Webinars",
//                 value: webinars.length,
//                 color: "from-violet-500 to-purple-600",
//                 icon: "🎥",
//               },
//               {
//                 title: "Learning Streak",
//                 value: "7",
//                 color: "from-green-500 to-emerald-600",
//                 icon: "🔥",
//               },
//               {
//                 title: "Study Hours",
//                 value: "18",
//                 color: "from-orange-500 to-red-500",
//                 icon: "⏰",
//               },
//             ].map((item) => (

//               <motion.div
//                 key={item.title}
//                 whileHover={{
//                   y: -8,
//                   scale: 1.03,
//                 }}
//                 className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-xl backdrop-blur-xl"
//               >

//                 <div className="flex items-center justify-between">

//                   <div>

//                     <p className="text-slate-500">

//                       {item.title}

//                     </p>

//                     <h2 className="mt-3 text-4xl font-black text-slate-800">

//                       {item.value}

//                     </h2>

//                   </div>

//                   <div
//                     className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-3xl text-white`}
//                   >
//                     {item.icon}
//                   </div>

//                 </div>

//               </motion.div>

//             ))}

//           </div>

//           {/* Continue with Quote & Goal section here... */}
//           {/* Quote & AI Goal */}

// <div className="grid lg:grid-cols-2 gap-8 mt-10">

//   {/* Quote */}

//   <motion.div
//     initial={{ opacity: 0, x: -30 }}
//     whileInView={{ opacity: 1, x: 0 }}
//     viewport={{ once: true }}
//     transition={{ duration: .6 }}
//     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
//   >

//     <div className="flex items-center gap-4">

//       <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-3xl">

//         💡

//       </div>

//       <div>

//         <h2 className="text-2xl font-bold text-slate-800">

//           Quote of the Day

//         </h2>

//         <p className="text-slate-500">

//           Stay motivated every day

//         </p>

//       </div>

//     </div>

//     <p className="mt-8 italic text-xl leading-9 text-slate-700">

//       "{quote}"

//     </p>

//   </motion.div>

//   {/* Goal */}

//   <motion.div
//     initial={{ opacity: 0, x: 30 }}
//     whileInView={{ opacity: 1, x: 0 }}
//     viewport={{ once: true }}
//     transition={{ duration: .6 }}
//     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
//   >

//     <div className="flex items-center justify-between">

//       <div>

//         <h2 className="text-2xl font-bold text-slate-800">

//           🎯 Today's Goal

//         </h2>

//         <p className="text-slate-500 mt-2">

//           Complete one lesson and solve one coding problem.

//         </p>

//       </div>

//       <div className="text-5xl">

//         🚀

//       </div>

//     </div>

//     <div className="mt-8">

//       <div className="flex justify-between mb-3">

//         <span className="font-medium text-slate-600">

//           Progress

//         </span>

//         <span className="font-bold text-green-600">

//           65%

//         </span>

//       </div>

//       <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">

//         <motion.div
//           initial={{ width: 0 }}
//           whileInView={{ width: "65%" }}
//           transition={{ duration: 1 }}
//           className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
//         />

//       </div>

//       <div className="grid grid-cols-3 gap-4 mt-8">

//         <div className="rounded-xl bg-sky-50 p-4 text-center">

//           <h3 className="font-bold text-sky-700">

//             4

//           </h3>

//           <p className="text-sm text-slate-500">

//             Lessons

//           </p>

//         </div>

//         <div className="rounded-xl bg-purple-50 p-4 text-center">

//           <h3 className="font-bold text-purple-700">

//             2

//           </h3>

//           <p className="text-sm text-slate-500">

//             Problems

//           </p>

//         </div>

//         <div className="rounded-xl bg-green-50 p-4 text-center">

//           <h3 className="font-bold text-green-700">

//             1

//           </h3>

//           <p className="text-sm text-slate-500">

//             Webinar

//           </p>

//         </div>

//       </div>

//     </div>

//   </motion.div>

// </div>

// {/* Latest Courses */}

// <motion.div
//   initial={{ opacity: 0, y: 40 }}
//   whileInView={{ opacity: 1, y: 0 }}
//   viewport={{ once: true }}
//   transition={{ duration: .7 }}
//   className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// >

//   <div className="flex justify-between items-center mb-8">

//     <div>

//       <h2 className="text-3xl font-bold text-slate-800">

//         📚 Latest Courses

//       </h2>

//       <p className="text-slate-500 mt-2">

//         Continue learning with the latest content

//       </p>

//     </div>

//     <button className="rounded-xl bg-sky-600 text-white px-5 py-3 hover:bg-sky-700 transition">

//       View All

//     </button>

//   </div>

//   <div className="grid lg:grid-cols-2 gap-6">

//     {

//       courses.length === 0 ?

//       (

//         <p className="text-slate-500">

//           No courses available.

//         </p>

//       )

//       :

//       courses.slice(0,4).map((course)=>(
//         <motion.div
//           key={course._id}
//           whileHover={{ y:-5 }}
//           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md hover:shadow-xl transition"
//         >

//           <div className="flex justify-between">

//             <div>

//               <h3 className="text-xl font-bold text-slate-800">

//                 {course.title}

//               </h3>

//               <p className="mt-2 text-slate-500">

//                 {course.category}

//               </p>

//             </div>

//             <div className="text-5xl">

//               📘

//             </div>

//           </div>

//           <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 text-white font-semibold hover:scale-[1.02] transition">

//             Continue Learning →

//           </button>

//         </motion.div>
//       ))

//     }

//   </div>

// </motion.div>

// {/* Upcoming Webinars */}

// <motion.div
//   initial={{ opacity:0,y:40 }}
//   whileInView={{ opacity:1,y:0 }}
//   viewport={{ once:true }}
//   transition={{ duration:.7 }}
//   className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// >

//   <div className="flex justify-between items-center mb-8">

//     <div>

//       <h2 className="text-3xl font-bold text-slate-800">

//         🎥 Upcoming Webinars

//       </h2>

//       <p className="text-slate-500 mt-2">

//         Learn directly from industry experts

//       </p>

//     </div>

//     <button className="rounded-xl bg-purple-600 px-5 py-3 text-white hover:bg-purple-700 transition">

//       Explore

//     </button>

//   </div>

//   <div className="grid lg:grid-cols-2 gap-6">

//     {

//       webinars.length===0 ?

//       (

//         <p>No upcoming webinars.</p>

//       )

//       :

//       webinars.slice(0,4).map((webinar)=>(

//         <motion.div
//           key={webinar._id}
//           whileHover={{ y:-5 }}
//           className="rounded-2xl bg-white border border-slate-200 p-6 shadow-md hover:shadow-xl transition"
//         >

//           <div className="flex justify-between">

//             <div>

//               <h3 className="text-xl font-bold">

//                 {webinar.title}

//               </h3>

//               <p className="mt-2 text-slate-500">

//                 {

//                   webinar.date

//                   ?

//                   new Date(webinar.date).toLocaleDateString()

//                   :

//                   "Upcoming Session"

//                 }

//               </p>

//             </div>

//             <div className="text-5xl">

//               🎤

//             </div>

//           </div>

//           <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-white font-semibold hover:scale-[1.02] transition">

//             Join Webinar →

//           </button>

//         </motion.div>

//       ))

//     }

//   </div>

// </motion.div>
// {/* Announcements & Learning Tips */}

// <div className="grid lg:grid-cols-2 gap-8 mt-10">

//   {/* Announcements */}

//   <motion.div
//     initial={{ opacity: 0, x: -40 }}
//     whileInView={{ opacity: 1, x: 0 }}
//     viewport={{ once: true }}
//     transition={{ duration: .6 }}
//     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
//   >

//     <div className="flex items-center justify-between mb-8">

//       <div>

//         <h2 className="text-3xl font-bold text-slate-800">

//           📢 Latest Announcements

//         </h2>

//         <p className="text-slate-500 mt-2">

//           Stay updated with campus activities

//         </p>

//       </div>

//       <div className="text-5xl">

//         🔔

//       </div>

//     </div>

//     <div className="space-y-5">

//       {

//         announcements.map((item, index)=>(

//           <motion.div
//             key={index}
//             whileHover={{ x:8 }}
//             className="flex gap-4 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50 p-5 transition"
//           >

//             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-white text-xl">

//               📌

//             </div>

//             <div>

//               <p className="font-medium text-slate-700">

//                 {item}

//               </p>

//               <p className="text-sm text-slate-400 mt-1">

//                 Just now

//               </p>

//             </div>

//           </motion.div>

//         ))

//       }

//     </div>

//   </motion.div>

//   {/* Learning Tips */}

//   <motion.div
//     initial={{ opacity:0,x:40 }}
//     whileInView={{ opacity:1,x:0 }}
//     viewport={{ once:true }}
//     transition={{ duration:.6 }}
//     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
//   >

//     <div className="flex items-center justify-between mb-8">

//       <div>

//         <h2 className="text-3xl font-bold text-slate-800">

//           📖 Daily Learning Tips

//         </h2>

//         <p className="text-slate-500 mt-2">

//           Improve your productivity

//         </p>

//       </div>

//       <div className="text-5xl">

//         💡

//       </div>

//     </div>

//     <div className="space-y-5">

//       {

//         tips.map((tip,index)=>(

//           <motion.div
//             key={index}
//             whileHover={{ scale:1.02 }}
//             className="flex gap-4 rounded-2xl border border-green-100 bg-gradient-to-r from-green-50 to-emerald-50 p-5"
//           >

//             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white">

//               ✔

//             </div>

//             <p className="leading-7 text-slate-700">

//               {tip}

//             </p>

//           </motion.div>

//         ))

//       }

//     </div>

//   </motion.div>

// </div>

// {/* Weekly Activity */}

// <motion.div
//   initial={{ opacity:0,y:40 }}
//   whileInView={{ opacity:1,y:0 }}
//   viewport={{ once:true }}
//   transition={{ duration:.7 }}
//   className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// >

//   <div className="flex items-center justify-between mb-8">

//     <div>

//       <h2 className="text-3xl font-bold text-slate-800">

//         📊 Weekly Activity

//       </h2>

//       <p className="text-slate-500 mt-2">

//         Your learning statistics

//       </p>

//     </div>

//     <div className="text-5xl">

//       📈

//     </div>

//   </div>

//   <div className="grid md:grid-cols-4 gap-6">

//     <motion.div
//       whileHover={{ y:-8 }}
//       className="rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-8 text-center text-white shadow-xl"
//     >

//       <div className="text-5xl">

//         📚

//       </div>

//       <h3 className="mt-5 text-5xl font-black">

//         {courses.length}

//       </h3>

//       <p className="mt-3">

//         Courses

//       </p>

//     </motion.div>

//     <motion.div
//       whileHover={{ y:-8 }}
//       className="rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 p-8 text-center text-white shadow-xl"
//     >

//       <div className="text-5xl">

//         🎥

//       </div>

//       <h3 className="mt-5 text-5xl font-black">

//         {webinars.length}

//       </h3>

//       <p className="mt-3">

//         Webinars

//       </p>

//     </motion.div>

//     <motion.div
//       whileHover={{ y:-8 }}
//       className="rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-center text-white shadow-xl"
//     >

//       <div className="text-5xl">

//         🔥

//       </div>

//       <h3 className="mt-5 text-5xl font-black">

//         7

//       </h3>

//       <p className="mt-3">

//         Day Streak

//       </p>

//     </motion.div>

//     <motion.div
//       whileHover={{ y:-8 }}
//       className="rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 p-8 text-center text-white shadow-xl"
//     >

//       <div className="text-5xl">

//         ⏰

//       </div>

//       <h3 className="mt-5 text-5xl font-black">

//         18h

//       </h3>

//       <p className="mt-3">

//         Study Time

//       </p>

//     </motion.div>

//   </div>

// </motion.div>

// {/* Motivation Banner */}

// <motion.div
//   initial={{ opacity:0,y:40 }}
//   whileInView={{ opacity:1,y:0 }}
//   viewport={{ once:true }}
//   transition={{ duration:.7 }}
//   className="mt-10 overflow-hidden rounded-[32px] bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 p-12 text-center text-white shadow-2xl"
// >

//   <motion.div
//     animate={{
//       y:[0,-8,0]
//     }}
//     transition={{
//       duration:4,
//       repeat:Infinity
//     }}
//   >

//     <div className="text-7xl">

//       🚀

//     </div>

//   </motion.div>

//   <h2 className="mt-6 text-4xl font-black">

//     Keep Learning. Keep Building.

//   </h2>

//   <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-sky-100">

//     Every course you complete, every webinar you attend,
//     every mentor you connect with and every project you
//     build brings you one step closer to your dream job.

//     Your future starts today.

//   </p>

//   <div className="mt-10 flex flex-wrap justify-center gap-5">

//     <button className="rounded-2xl bg-white px-8 py-4 font-semibold text-sky-700 transition hover:scale-105">

//       Explore Courses

//     </button>

//     <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/20">

//       Join Webinar

//     </button>

//   </div>

// </motion.div>

// </div>

// </div>

// </div>

// );

// }

// export default StudentDashboard;

// // import React, { useEffect, useState } from "react";
// // import { motion } from "framer-motion";
// // import axios from "axios";

// // import StudentSidebar from "../../components/student/StudentSidebar";
// // import RoleTopbar from "../../components/RoleTopbar";

// // function StudentDashboard() {
// //   const token = localStorage.getItem("token");

// //   const [courses, setCourses] = useState([]);
// //   const [webinars, setWebinars] = useState([]);

// //   const quotes = [
// //     "Consistency beats talent when talent doesn't work hard.",
// //     "Build projects. Learn continuously. Stay curious.",
// //     "Every expert was once a beginner.",
// //     "Code. Learn. Improve. Repeat.",
// //     "Small progress every day leads to big success.",
// //   ];

// //   const tips = [
// //     "Practice DSA for at least 30 minutes daily.",
// //     "Build one project every month.",
// //     "Attend every webinar to improve your skills.",
// //     "Update your resume regularly.",
// //     "Apply to internships consistently.",
// //   ];

// //   const announcements = [
// //     "🚀 New MERN Stack course published.",
// //     "🎥 AI Career Webinar starts this Saturday.",
// //     "💼 Placement drive registrations are open.",
// //     "🏆 Weekly coding challenge is now live.",
// //   ];

// //   const [quote] = useState(
// //     quotes[Math.floor(Math.random() * quotes.length)]
// //   );

// //   useEffect(() => {
// //     fetchDashboard();
// //   }, []);

// //   const fetchDashboard = async () => {
// //     try {
// //       const headers = {
// //         Authorization: `Bearer ${token}`,
// //       };

// //       const [courseRes, webinarRes] = await Promise.all([
// //         axios.get("http://localhost:5000/api/lms/courses", { headers }),
// //         axios.get("http://localhost:5000/api/webinars", { headers }),
// //       ]);

// //       setCourses(courseRes.data);
// //       setWebinars(webinarRes.data);
// //     } catch (error) {
// //       console.log(error);
// //     }
// //   };

// //   return (
// //     <div className="flex min-h-screen bg-slate-50">

// //       <StudentSidebar />

// //       <div className="relative flex-1 overflow-hidden">

// //         {/* Animated Background */}

// //         <div className="absolute inset-0 -z-10">

// //           <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-indigo-100" />

// //           <motion.div
// //             animate={{
// //               x: [0, 80, 0],
// //               y: [0, -50, 0],
// //             }}
// //             transition={{
// //               duration: 14,
// //               repeat: Infinity,
// //               ease: "easeInOut",
// //             }}
// //             className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl"
// //           />

// //           <motion.div
// //             animate={{
// //               x: [0, -100, 0],
// //               y: [0, 60, 0],
// //             }}
// //             transition={{
// //               duration: 16,
// //               repeat: Infinity,
// //               ease: "easeInOut",
// //             }}
// //             className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-indigo-300/30 blur-3xl"
// //           />

// //           <div
// //             className="absolute inset-0 opacity-[0.05]"
// //             style={{
// //               backgroundImage: `
// //               linear-gradient(to right,#000 1px,transparent 1px),
// //               linear-gradient(to bottom,#000 1px,transparent 1px)
// //               `,
// //               backgroundSize: "60px 60px",
// //             }}
// //           />

// //         </div>

// //         <RoleTopbar
// //           title="Student Dashboard"
// //           color="text-sky-600"
// //         />

// //         <div className="p-8">

// //           {/* HERO */}

// //           <motion.div
// //             initial={{ opacity: 0, y: 40 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: .7 }}
// //             className="overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 p-10 text-white shadow-2xl"
// //           >

// //             <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

// //               <div>

// //                 <p className="uppercase tracking-[5px] text-sky-200">

// //                   Welcome Back

// //                 </p>

// //                 <h1 className="mt-4 text-5xl font-black leading-tight">

// //                   Continue Building
// //                   <br />
// //                   Your Dream Career 🚀

// //                 </h1>

// //                 <p className="mt-6 max-w-2xl text-lg text-sky-100">

// //                   Learn new technologies, attend webinars,
// //                   collaborate with mentors and alumni,
// //                   and prepare yourself for top product companies.

// //                 </p>

// //                 <div className="mt-8 flex flex-wrap gap-4">

// //                   <button className="rounded-xl bg-white px-7 py-3 font-semibold text-sky-700 transition hover:scale-105">

// //                     Continue Learning

// //                   </button>

// //                   <button className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-semibold backdrop-blur hover:bg-white/20">

// //                     Explore Courses

// //                   </button>

// //                 </div>

// //               </div>

// //               <div className="grid grid-cols-2 gap-5">

// //                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

// //                   <div className="text-5xl">📚</div>

// //                   <h2 className="mt-4 text-4xl font-black">

// //                     {courses.length}

// //                   </h2>

// //                   <p className="mt-2 text-sky-100">

// //                     Published Courses

// //                   </p>

// //                 </div>

// //                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

// //                   <div className="text-5xl">🎥</div>

// //                   <h2 className="mt-4 text-4xl font-black">

// //                     {webinars.length}

// //                   </h2>

// //                   <p className="mt-2 text-sky-100">

// //                     Live Webinars

// //                   </p>

// //                 </div>

// //                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

// //                   <div className="text-5xl">🔥</div>

// //                   <h2 className="mt-4 text-4xl font-black">

// //                     7

// //                   </h2>

// //                   <p className="mt-2 text-sky-100">

// //                     Day Streak

// //                   </p>

// //                 </div>

// //                 <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

// //                   <div className="text-5xl">🏆</div>

// //                   <h2 className="mt-4 text-4xl font-black">

// //                     12

// //                   </h2>

// //                   <p className="mt-2 text-sky-100">

// //                     Achievements

// //                   </p>

// //                 </div>

// //               </div>

// //             </div>

// //           </motion.div>

// //           {/* ANALYTICS */}

// //           <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

// //             {[
// //               {
// //                 title: "Courses",
// //                 value: courses.length,
// //                 color: "from-sky-500 to-blue-600",
// //                 icon: "📚",
// //               },
// //               {
// //                 title: "Webinars",
// //                 value: webinars.length,
// //                 color: "from-violet-500 to-purple-600",
// //                 icon: "🎥",
// //               },
// //               {
// //                 title: "Learning Streak",
// //                 value: "7",
// //                 color: "from-green-500 to-emerald-600",
// //                 icon: "🔥",
// //               },
// //               {
// //                 title: "Study Hours",
// //                 value: "18",
// //                 color: "from-orange-500 to-red-500",
// //                 icon: "⏰",
// //               },
// //             ].map((item) => (

// //               <motion.div
// //                 key={item.title}
// //                 whileHover={{
// //                   y: -8,
// //                   scale: 1.03,
// //                 }}
// //                 className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-xl backdrop-blur-xl"
// //               >

// //                 <div className="flex items-center justify-between">

// //                   <div>

// //                     <p className="text-slate-500">

// //                       {item.title}

// //                     </p>

// //                     <h2 className="mt-3 text-4xl font-black text-slate-800">

// //                       {item.value}

// //                     </h2>

// //                   </div>

// //                   <div
// //                     className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-3xl text-white`}
// //                   >
// //                     {item.icon}
// //                   </div>

// //                 </div>

// //               </motion.div>

// //             ))}

// //           </div>

// //           {/* Continue with Quote & Goal section here... */}
// //           {/* Quote & AI Goal */}

// // <div className="grid lg:grid-cols-2 gap-8 mt-10">

// //   {/* Quote */}

// //   <motion.div
// //     initial={{ opacity: 0, x: -30 }}
// //     whileInView={{ opacity: 1, x: 0 }}
// //     viewport={{ once: true }}
// //     transition={{ duration: .6 }}
// //     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// //   >

// //     <div className="flex items-center gap-4">

// //       <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-3xl">

// //         💡

// //       </div>

// //       <div>

// //         <h2 className="text-2xl font-bold text-slate-800">

// //           Quote of the Day

// //         </h2>

// //         <p className="text-slate-500">

// //           Stay motivated every day

// //         </p>

// //       </div>

// //     </div>

// //     <p className="mt-8 italic text-xl leading-9 text-slate-700">

// //       "{quote}"

// //     </p>

// //   </motion.div>

// //   {/* Goal */}

// //   <motion.div
// //     initial={{ opacity: 0, x: 30 }}
// //     whileInView={{ opacity: 1, x: 0 }}
// //     viewport={{ once: true }}
// //     transition={{ duration: .6 }}
// //     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// //   >

// //     <div className="flex items-center justify-between">

// //       <div>

// //         <h2 className="text-2xl font-bold text-slate-800">

// //           🎯 Today's Goal

// //         </h2>

// //         <p className="text-slate-500 mt-2">

// //           Complete one lesson and solve one coding problem.

// //         </p>

// //       </div>

// //       <div className="text-5xl">

// //         🚀

// //       </div>

// //     </div>

// //     <div className="mt-8">

// //       <div className="flex justify-between mb-3">

// //         <span className="font-medium text-slate-600">

// //           Progress

// //         </span>

// //         <span className="font-bold text-green-600">

// //           65%

// //         </span>

// //       </div>

// //       <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">

// //         <motion.div
// //           initial={{ width: 0 }}
// //           whileInView={{ width: "65%" }}
// //           transition={{ duration: 1 }}
// //           className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
// //         />

// //       </div>

// //       <div className="grid grid-cols-3 gap-4 mt-8">

// //         <div className="rounded-xl bg-sky-50 p-4 text-center">

// //           <h3 className="font-bold text-sky-700">

// //             4

// //           </h3>

// //           <p className="text-sm text-slate-500">

// //             Lessons

// //           </p>

// //         </div>

// //         <div className="rounded-xl bg-purple-50 p-4 text-center">

// //           <h3 className="font-bold text-purple-700">

// //             2

// //           </h3>

// //           <p className="text-sm text-slate-500">

// //             Problems

// //           </p>

// //         </div>

// //         <div className="rounded-xl bg-green-50 p-4 text-center">

// //           <h3 className="font-bold text-green-700">

// //             1

// //           </h3>

// //           <p className="text-sm text-slate-500">

// //             Webinar

// //           </p>

// //         </div>

// //       </div>

// //     </div>

// //   </motion.div>

// // </div>

// // {/* Latest Courses */}

// // <motion.div
// //   initial={{ opacity: 0, y: 40 }}
// //   whileInView={{ opacity: 1, y: 0 }}
// //   viewport={{ once: true }}
// //   transition={{ duration: .7 }}
// //   className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// // >

// //   <div className="flex justify-between items-center mb-8">

// //     <div>

// //       <h2 className="text-3xl font-bold text-slate-800">

// //         📚 Latest Courses

// //       </h2>

// //       <p className="text-slate-500 mt-2">

// //         Continue learning with the latest content

// //       </p>

// //     </div>

// //     <button className="rounded-xl bg-sky-600 text-white px-5 py-3 hover:bg-sky-700 transition">

// //       View All

// //     </button>

// //   </div>

// //   <div className="grid lg:grid-cols-2 gap-6">

// //     {

// //       courses.length === 0 ?

// //       (

// //         <p className="text-slate-500">

// //           No courses available.

// //         </p>

// //       )

// //       :

// //       courses.slice(0,4).map((course)=>(
// //         <motion.div
// //           key={course._id}
// //           whileHover={{ y:-5 }}
// //           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md hover:shadow-xl transition"
// //         >

// //           <div className="flex justify-between">

// //             <div>

// //               <h3 className="text-xl font-bold text-slate-800">

// //                 {course.title}

// //               </h3>

// //               <p className="mt-2 text-slate-500">

// //                 {course.category}

// //               </p>

// //             </div>

// //             <div className="text-5xl">

// //               📘

// //             </div>

// //           </div>

// //           <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 text-white font-semibold hover:scale-[1.02] transition">

// //             Continue Learning →

// //           </button>

// //         </motion.div>
// //       ))

// //     }

// //   </div>

// // </motion.div>

// // {/* Upcoming Webinars */}

// // <motion.div
// //   initial={{ opacity:0,y:40 }}
// //   whileInView={{ opacity:1,y:0 }}
// //   viewport={{ once:true }}
// //   transition={{ duration:.7 }}
// //   className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// // >

// //   <div className="flex justify-between items-center mb-8">

// //     <div>

// //       <h2 className="text-3xl font-bold text-slate-800">

// //         🎥 Upcoming Webinars

// //       </h2>

// //       <p className="text-slate-500 mt-2">

// //         Learn directly from industry experts

// //       </p>

// //     </div>

// //     <button className="rounded-xl bg-purple-600 px-5 py-3 text-white hover:bg-purple-700 transition">

// //       Explore

// //     </button>

// //   </div>

// //   <div className="grid lg:grid-cols-2 gap-6">

// //     {

// //       webinars.length===0 ?

// //       (

// //         <p>No upcoming webinars.</p>

// //       )

// //       :

// //       webinars.slice(0,4).map((webinar)=>(

// //         <motion.div
// //           key={webinar._id}
// //           whileHover={{ y:-5 }}
// //           className="rounded-2xl bg-white border border-slate-200 p-6 shadow-md hover:shadow-xl transition"
// //         >

// //           <div className="flex justify-between">

// //             <div>

// //               <h3 className="text-xl font-bold">

// //                 {webinar.title}

// //               </h3>

// //               <p className="mt-2 text-slate-500">

// //                 {

// //                   webinar.date

// //                   ?

// //                   new Date(webinar.date).toLocaleDateString()

// //                   :

// //                   "Upcoming Session"

// //                 }

// //               </p>

// //             </div>

// //             <div className="text-5xl">

// //               🎤

// //             </div>

// //           </div>

// //           <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-white font-semibold hover:scale-[1.02] transition">

// //             Join Webinar →

// //           </button>

// //         </motion.div>

// //       ))

// //     }

// //   </div>

// // </motion.div>
// // {/* Announcements & Learning Tips */}

// // <div className="grid lg:grid-cols-2 gap-8 mt-10">

// //   {/* Announcements */}

// //   <motion.div
// //     initial={{ opacity: 0, x: -40 }}
// //     whileInView={{ opacity: 1, x: 0 }}
// //     viewport={{ once: true }}
// //     transition={{ duration: .6 }}
// //     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// //   >

// //     <div className="flex items-center justify-between mb-8">

// //       <div>

// //         <h2 className="text-3xl font-bold text-slate-800">

// //           📢 Latest Announcements

// //         </h2>

// //         <p className="text-slate-500 mt-2">

// //           Stay updated with campus activities

// //         </p>

// //       </div>

// //       <div className="text-5xl">

// //         🔔

// //       </div>

// //     </div>

// //     <div className="space-y-5">

// //       {

// //         announcements.map((item, index)=>(

// //           <motion.div
// //             key={index}
// //             whileHover={{ x:8 }}
// //             className="flex gap-4 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50 p-5 transition"
// //           >

// //             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-white text-xl">

// //               📌

// //             </div>

// //             <div>

// //               <p className="font-medium text-slate-700">

// //                 {item}

// //               </p>

// //               <p className="text-sm text-slate-400 mt-1">

// //                 Just now

// //               </p>

// //             </div>

// //           </motion.div>

// //         ))

// //       }

// //     </div>

// //   </motion.div>

// //   {/* Learning Tips */}

// //   <motion.div
// //     initial={{ opacity:0,x:40 }}
// //     whileInView={{ opacity:1,x:0 }}
// //     viewport={{ once:true }}
// //     transition={{ duration:.6 }}
// //     className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// //   >

// //     <div className="flex items-center justify-between mb-8">

// //       <div>

// //         <h2 className="text-3xl font-bold text-slate-800">

// //           📖 Daily Learning Tips

// //         </h2>

// //         <p className="text-slate-500 mt-2">

// //           Improve your productivity

// //         </p>

// //       </div>

// //       <div className="text-5xl">

// //         💡

// //       </div>

// //     </div>

// //     <div className="space-y-5">

// //       {

// //         tips.map((tip,index)=>(

// //           <motion.div
// //             key={index}
// //             whileHover={{ scale:1.02 }}
// //             className="flex gap-4 rounded-2xl border border-green-100 bg-gradient-to-r from-green-50 to-emerald-50 p-5"
// //           >

// //             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white">

// //               ✔

// //             </div>

// //             <p className="leading-7 text-slate-700">

// //               {tip}

// //             </p>

// //           </motion.div>

// //         ))

// //       }

// //     </div>

// //   </motion.div>

// // </div>

// // {/* Weekly Activity */}

// // <motion.div
// //   initial={{ opacity:0,y:40 }}
// //   whileInView={{ opacity:1,y:0 }}
// //   viewport={{ once:true }}
// //   transition={{ duration:.7 }}
// //   className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
// // >

// //   <div className="flex items-center justify-between mb-8">

// //     <div>

// //       <h2 className="text-3xl font-bold text-slate-800">

// //         📊 Weekly Activity

// //       </h2>

// //       <p className="text-slate-500 mt-2">

// //         Your learning statistics

// //       </p>

// //     </div>

// //     <div className="text-5xl">

// //       📈

// //     </div>

// //   </div>

// //   <div className="grid md:grid-cols-4 gap-6">

// //     <motion.div
// //       whileHover={{ y:-8 }}
// //       className="rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-8 text-center text-white shadow-xl"
// //     >

// //       <div className="text-5xl">

// //         📚

// //       </div>

// //       <h3 className="mt-5 text-5xl font-black">

// //         {courses.length}

// //       </h3>

// //       <p className="mt-3">

// //         Courses

// //       </p>

// //     </motion.div>

// //     <motion.div
// //       whileHover={{ y:-8 }}
// //       className="rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 p-8 text-center text-white shadow-xl"
// //     >

// //       <div className="text-5xl">

// //         🎥

// //       </div>

// //       <h3 className="mt-5 text-5xl font-black">

// //         {webinars.length}

// //       </h3>

// //       <p className="mt-3">

// //         Webinars

// //       </p>

// //     </motion.div>

// //     <motion.div
// //       whileHover={{ y:-8 }}
// //       className="rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-center text-white shadow-xl"
// //     >

// //       <div className="text-5xl">

// //         🔥

// //       </div>

// //       <h3 className="mt-5 text-5xl font-black">

// //         7

// //       </h3>

// //       <p className="mt-3">

// //         Day Streak

// //       </p>

// //     </motion.div>

// //     <motion.div
// //       whileHover={{ y:-8 }}
// //       className="rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 p-8 text-center text-white shadow-xl"
// //     >

// //       <div className="text-5xl">

// //         ⏰

// //       </div>

// //       <h3 className="mt-5 text-5xl font-black">

// //         18h

// //       </h3>

// //       <p className="mt-3">

// //         Study Time

// //       </p>

// //     </motion.div>

// //   </div>

// // </motion.div>

// // {/* Motivation Banner */}

// // <motion.div
// //   initial={{ opacity:0,y:40 }}
// //   whileInView={{ opacity:1,y:0 }}
// //   viewport={{ once:true }}
// //   transition={{ duration:.7 }}
// //   className="mt-10 overflow-hidden rounded-[32px] bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 p-12 text-center text-white shadow-2xl"
// // >

// //   <motion.div
// //     animate={{
// //       y:[0,-8,0]
// //     }}
// //     transition={{
// //       duration:4,
// //       repeat:Infinity
// //     }}
// //   >

// //     <div className="text-7xl">

// //       🚀

// //     </div>

// //   </motion.div>

// //   <h2 className="mt-6 text-4xl font-black">

// //     Keep Learning. Keep Building.

// //   </h2>

// //   <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-sky-100">

// //     Every course you complete, every webinar you attend,
// //     every mentor you connect with and every project you
// //     build brings you one step closer to your dream job.

// //     Your future starts today.

// //   </p>

// //   <div className="mt-10 flex flex-wrap justify-center gap-5">

// //     <button className="rounded-2xl bg-white px-8 py-4 font-semibold text-sky-700 transition hover:scale-105">

// //       Explore Courses

// //     </button>

// //     <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/20">

// //       Join Webinar

// //     </button>

// //   </div>

// // </motion.div>

// // </div>

// // </div>

// // </div>

// // );

// // }

// // export default StudentDashboard;