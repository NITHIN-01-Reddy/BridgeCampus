import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

import StudentSidebar from "../../components/student/StudentSidebar";
import RoleTopbar from "../../components/RoleTopbar";

function StudentDashboard() {
  const token = localStorage.getItem("token");

  const [courses, setCourses] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [profile, setProfile] = useState(null);

  const quotes = [
    "Consistency beats talent when talent doesn't work hard.",
    "Build projects. Learn continuously. Stay curious.",
    "Every expert was once a beginner.",
    "Code. Learn. Improve. Repeat.",
    "Small progress every day leads to big success.",
  ];

  const tips = [
    "Practice DSA for at least 30 minutes daily.",
    "Build one project every month.",
    "Attend every webinar to improve your skills.",
    "Update your resume regularly.",
    "Apply to internships consistently.",
  ];

  const announcements = [
    "🚀 New MERN Stack course published.",
    "🎥 AI Career Webinar starts this Saturday.",
    "💼 Placement drive registrations are open.",
    "🏆 Weekly coding challenge is now live.",
  ];

  const [quote] = useState(
    quotes[Math.floor(Math.random() * quotes.length)]
  );

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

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

  return (
    <div className="flex min-h-screen bg-slate-50">

      <StudentSidebar />

      <div className="relative flex-1 overflow-hidden">

        {/* Animated Background */}

        <div className="absolute inset-0 -z-10">

          <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-indigo-100" />

          <motion.div
            animate={{
              x: [0, 80, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl"
          />

          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, 60, 0],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-indigo-300/30 blur-3xl"
          />

          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `
              linear-gradient(to right,#000 1px,transparent 1px),
              linear-gradient(to bottom,#000 1px,transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

        </div>

        <RoleTopbar
          title="Student Dashboard"
          color="text-sky-600"
        />

        <div className="p-8">

          {/* HERO */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 p-10 text-white shadow-2xl"
          >

            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">

              <div>

                <p className="uppercase tracking-[5px] text-sky-200">

                  Welcome Back

                </p>

                <h1 className="mt-4 text-5xl font-black leading-tight">

                  Continue Building
                  <br />
                  Your Dream Career 🚀

                </h1>

                <p className="mt-6 max-w-2xl text-lg text-sky-100">

                  Learn new technologies, attend webinars,
                  collaborate with mentors and alumni,
                  and prepare yourself for top product companies.

                </p>

                <div className="mt-8 flex flex-wrap gap-4">

                  <button className="rounded-xl bg-white px-7 py-3 font-semibold text-sky-700 transition hover:scale-105">

                    Continue Learning

                  </button>

                  <button className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-semibold backdrop-blur hover:bg-white/20">

                    Explore Courses

                  </button>

                </div>

              </div>

              <div className="grid grid-cols-2 gap-5">

                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

                  <div className="text-5xl">📚</div>

                  <h2 className="mt-4 text-4xl font-black">

                    {courses.length}

                  </h2>

                  <p className="mt-2 text-sky-100">

                    Published Courses

                  </p>

                </div>

                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

                  <div className="text-5xl">🎥</div>

                  <h2 className="mt-4 text-4xl font-black">

                    {webinars.length}

                  </h2>

                  <p className="mt-2 text-sky-100">

                    Live Webinars

                  </p>

                </div>

                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

                  <div className="text-5xl">🔥</div>

                  <h2 className="mt-4 text-4xl font-black">

                    7

                  </h2>

                  <p className="mt-2 text-sky-100">

                    Day Streak

                  </p>

                </div>

                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-xl">

                  <div className="text-5xl">🏆</div>

                  <h2 className="mt-4 text-4xl font-black">

                    12

                  </h2>

                  <p className="mt-2 text-sky-100">

                    Achievements

                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* My Enrolled Course — reflects the actual course this student registered for */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .1 }}
            className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
          >

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 text-3xl text-white">
                  🎓
                </div>

                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                    My Enrolled Course
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-800">
                    {profile?.isEnrolled && profile?.enrolledCourse
                      ? profile.enrolledCourse
                      : "Not enrolled yet"}
                  </h2>
                </div>

              </div>

              {!profile?.isEnrolled && (
                <a
                  href="/student-home"
                  className="rounded-xl bg-sky-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-sky-700"
                >
                  Choose a Course
                </a>
              )}

            </div>

          </motion.div>

          {/* ANALYTICS */}

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {[
              {
                title: "Courses",
                value: courses.length,
                color: "from-sky-500 to-blue-600",
                icon: "📚",
              },
              {
                title: "Webinars",
                value: webinars.length,
                color: "from-violet-500 to-purple-600",
                icon: "🎥",
              },
              {
                title: "Learning Streak",
                value: "7",
                color: "from-green-500 to-emerald-600",
                icon: "🔥",
              },
              {
                title: "Study Hours",
                value: "18",
                color: "from-orange-500 to-red-500",
                icon: "⏰",
              },
            ].map((item) => (

              <motion.div
                key={item.title}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-xl backdrop-blur-xl"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-slate-500">

                      {item.title}

                    </p>

                    <h2 className="mt-3 text-4xl font-black text-slate-800">

                      {item.value}

                    </h2>

                  </div>

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-3xl text-white`}
                  >
                    {item.icon}
                  </div>

                </div>

              </motion.div>

            ))}

          </div>

          {/* Continue with Quote & Goal section here... */}
          {/* Quote & AI Goal */}

<div className="grid lg:grid-cols-2 gap-8 mt-10">

  {/* Quote */}

  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: .6 }}
    className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
  >

    <div className="flex items-center gap-4">

      <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-3xl">

        💡

      </div>

      <div>

        <h2 className="text-2xl font-bold text-slate-800">

          Quote of the Day

        </h2>

        <p className="text-slate-500">

          Stay motivated every day

        </p>

      </div>

    </div>

    <p className="mt-8 italic text-xl leading-9 text-slate-700">

      "{quote}"

    </p>

  </motion.div>

  {/* Goal */}

  <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: .6 }}
    className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
  >

    <div className="flex items-center justify-between">

      <div>

        <h2 className="text-2xl font-bold text-slate-800">

          🎯 Today's Goal

        </h2>

        <p className="text-slate-500 mt-2">

          Complete one lesson and solve one coding problem.

        </p>

      </div>

      <div className="text-5xl">

        🚀

      </div>

    </div>

    <div className="mt-8">

      <div className="flex justify-between mb-3">

        <span className="font-medium text-slate-600">

          Progress

        </span>

        <span className="font-bold text-green-600">

          65%

        </span>

      </div>

      <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "65%" }}
          transition={{ duration: 1 }}
          className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
        />

      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">

        <div className="rounded-xl bg-sky-50 p-4 text-center">

          <h3 className="font-bold text-sky-700">

            4

          </h3>

          <p className="text-sm text-slate-500">

            Lessons

          </p>

        </div>

        <div className="rounded-xl bg-purple-50 p-4 text-center">

          <h3 className="font-bold text-purple-700">

            2

          </h3>

          <p className="text-sm text-slate-500">

            Problems

          </p>

        </div>

        <div className="rounded-xl bg-green-50 p-4 text-center">

          <h3 className="font-bold text-green-700">

            1

          </h3>

          <p className="text-sm text-slate-500">

            Webinar

          </p>

        </div>

      </div>

    </div>

  </motion.div>

</div>

{/* Latest Courses */}

<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: .7 }}
  className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
>

  <div className="flex justify-between items-center mb-8">

    <div>

      <h2 className="text-3xl font-bold text-slate-800">

        📚 Latest Courses

      </h2>

      <p className="text-slate-500 mt-2">

        Continue learning with the latest content

      </p>

    </div>

    <button className="rounded-xl bg-sky-600 text-white px-5 py-3 hover:bg-sky-700 transition">

      View All

    </button>

  </div>

  <div className="grid lg:grid-cols-2 gap-6">

    {

      courses.length === 0 ?

      (

        <p className="text-slate-500">

          No courses available.

        </p>

      )

      :

      courses.slice(0,4).map((course)=>(
        <motion.div
          key={course._id}
          whileHover={{ y:-5 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md hover:shadow-xl transition"
        >

          <div className="flex justify-between">

            <div>

              <h3 className="text-xl font-bold text-slate-800">

                {course.title}

              </h3>

              <p className="mt-2 text-slate-500">

                {course.category}

              </p>

            </div>

            <div className="text-5xl">

              📘

            </div>

          </div>

          <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 text-white font-semibold hover:scale-[1.02] transition">

            Continue Learning →

          </button>

        </motion.div>
      ))

    }

  </div>

</motion.div>

{/* Upcoming Webinars */}

<motion.div
  initial={{ opacity:0,y:40 }}
  whileInView={{ opacity:1,y:0 }}
  viewport={{ once:true }}
  transition={{ duration:.7 }}
  className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
>

  <div className="flex justify-between items-center mb-8">

    <div>

      <h2 className="text-3xl font-bold text-slate-800">

        🎥 Upcoming Webinars

      </h2>

      <p className="text-slate-500 mt-2">

        Learn directly from industry experts

      </p>

    </div>

    <button className="rounded-xl bg-purple-600 px-5 py-3 text-white hover:bg-purple-700 transition">

      Explore

    </button>

  </div>

  <div className="grid lg:grid-cols-2 gap-6">

    {

      webinars.length===0 ?

      (

        <p>No upcoming webinars.</p>

      )

      :

      webinars.slice(0,4).map((webinar)=>(

        <motion.div
          key={webinar._id}
          whileHover={{ y:-5 }}
          className="rounded-2xl bg-white border border-slate-200 p-6 shadow-md hover:shadow-xl transition"
        >

          <div className="flex justify-between">

            <div>

              <h3 className="text-xl font-bold">

                {webinar.title}

              </h3>

              <p className="mt-2 text-slate-500">

                {

                  webinar.date

                  ?

                  new Date(webinar.date).toLocaleDateString()

                  :

                  "Upcoming Session"

                }

              </p>

            </div>

            <div className="text-5xl">

              🎤

            </div>

          </div>

          <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-white font-semibold hover:scale-[1.02] transition">

            Join Webinar →

          </button>

        </motion.div>

      ))

    }

  </div>

</motion.div>
{/* Announcements & Learning Tips */}

<div className="grid lg:grid-cols-2 gap-8 mt-10">

  {/* Announcements */}

  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: .6 }}
    className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
  >

    <div className="flex items-center justify-between mb-8">

      <div>

        <h2 className="text-3xl font-bold text-slate-800">

          📢 Latest Announcements

        </h2>

        <p className="text-slate-500 mt-2">

          Stay updated with campus activities

        </p>

      </div>

      <div className="text-5xl">

        🔔

      </div>

    </div>

    <div className="space-y-5">

      {

        announcements.map((item, index)=>(

          <motion.div
            key={index}
            whileHover={{ x:8 }}
            className="flex gap-4 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50 p-5 transition"
          >

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-white text-xl">

              📌

            </div>

            <div>

              <p className="font-medium text-slate-700">

                {item}

              </p>

              <p className="text-sm text-slate-400 mt-1">

                Just now

              </p>

            </div>

          </motion.div>

        ))

      }

    </div>

  </motion.div>

  {/* Learning Tips */}

  <motion.div
    initial={{ opacity:0,x:40 }}
    whileInView={{ opacity:1,x:0 }}
    viewport={{ once:true }}
    transition={{ duration:.6 }}
    className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
  >

    <div className="flex items-center justify-between mb-8">

      <div>

        <h2 className="text-3xl font-bold text-slate-800">

          📖 Daily Learning Tips

        </h2>

        <p className="text-slate-500 mt-2">

          Improve your productivity

        </p>

      </div>

      <div className="text-5xl">

        💡

      </div>

    </div>

    <div className="space-y-5">

      {

        tips.map((tip,index)=>(

          <motion.div
            key={index}
            whileHover={{ scale:1.02 }}
            className="flex gap-4 rounded-2xl border border-green-100 bg-gradient-to-r from-green-50 to-emerald-50 p-5"
          >

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white">

              ✔

            </div>

            <p className="leading-7 text-slate-700">

              {tip}

            </p>

          </motion.div>

        ))

      }

    </div>

  </motion.div>

</div>

{/* Weekly Activity */}

<motion.div
  initial={{ opacity:0,y:40 }}
  whileInView={{ opacity:1,y:0 }}
  viewport={{ once:true }}
  transition={{ duration:.7 }}
  className="mt-10 rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl p-8"
>

  <div className="flex items-center justify-between mb-8">

    <div>

      <h2 className="text-3xl font-bold text-slate-800">

        📊 Weekly Activity

      </h2>

      <p className="text-slate-500 mt-2">

        Your learning statistics

      </p>

    </div>

    <div className="text-5xl">

      📈

    </div>

  </div>

  <div className="grid md:grid-cols-4 gap-6">

    <motion.div
      whileHover={{ y:-8 }}
      className="rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-8 text-center text-white shadow-xl"
    >

      <div className="text-5xl">

        📚

      </div>

      <h3 className="mt-5 text-5xl font-black">

        {courses.length}

      </h3>

      <p className="mt-3">

        Courses

      </p>

    </motion.div>

    <motion.div
      whileHover={{ y:-8 }}
      className="rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 p-8 text-center text-white shadow-xl"
    >

      <div className="text-5xl">

        🎥

      </div>

      <h3 className="mt-5 text-5xl font-black">

        {webinars.length}

      </h3>

      <p className="mt-3">

        Webinars

      </p>

    </motion.div>

    <motion.div
      whileHover={{ y:-8 }}
      className="rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-center text-white shadow-xl"
    >

      <div className="text-5xl">

        🔥

      </div>

      <h3 className="mt-5 text-5xl font-black">

        7

      </h3>

      <p className="mt-3">

        Day Streak

      </p>

    </motion.div>

    <motion.div
      whileHover={{ y:-8 }}
      className="rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 p-8 text-center text-white shadow-xl"
    >

      <div className="text-5xl">

        ⏰

      </div>

      <h3 className="mt-5 text-5xl font-black">

        18h

      </h3>

      <p className="mt-3">

        Study Time

      </p>

    </motion.div>

  </div>

</motion.div>

{/* Motivation Banner */}

<motion.div
  initial={{ opacity:0,y:40 }}
  whileInView={{ opacity:1,y:0 }}
  viewport={{ once:true }}
  transition={{ duration:.7 }}
  className="mt-10 overflow-hidden rounded-[32px] bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 p-12 text-center text-white shadow-2xl"
>

  <motion.div
    animate={{
      y:[0,-8,0]
    }}
    transition={{
      duration:4,
      repeat:Infinity
    }}
  >

    <div className="text-7xl">

      🚀

    </div>

  </motion.div>

  <h2 className="mt-6 text-4xl font-black">

    Keep Learning. Keep Building.

  </h2>

  <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-sky-100">

    Every course you complete, every webinar you attend,
    every mentor you connect with and every project you
    build brings you one step closer to your dream job.

    Your future starts today.

  </p>

  <div className="mt-10 flex flex-wrap justify-center gap-5">

    <button className="rounded-2xl bg-white px-8 py-4 font-semibold text-sky-700 transition hover:scale-105">

      Explore Courses

    </button>

    <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/20">

      Join Webinar

    </button>

  </div>

</motion.div>

</div>

</div>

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

//       const [courseRes, webinarRes] = await Promise.all([
//         axios.get("http://localhost:5000/api/lms/courses", { headers }),
//         axios.get("http://localhost:5000/api/webinars", { headers }),
//       ]);

//       setCourses(courseRes.data);
//       setWebinars(webinarRes.data);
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