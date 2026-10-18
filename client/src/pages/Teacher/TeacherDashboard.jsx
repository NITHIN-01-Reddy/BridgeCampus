import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaProjectDiagram,
  FaComments,
  FaBook,
  FaBriefcase,
  FaBuilding,
  FaUserGraduate,
  FaUser,
} from "react-icons/fa";

import TeacherSidebar from "../../components/teacher/TeacherSidebar";
import RoleTopbar from "../../components/RoleTopbar";
import StudentCard from "../../components/students/StudentCard";

const API = "http://localhost:5000/api";

const quickActions = [
  { to: "/teacher-feed", label: "Feed", text: "See what the campus network is sharing.", icon: FaProjectDiagram },
  { to: "/teacher-chat", label: "Chat", text: "Talk to students and colleagues.", icon: FaComments },
  { to: "/create-course", label: "Create Course", text: "Build a course and publish it for students.", icon: FaBook },
  { to: "/teacher-jobs", label: "Create Opportunity", text: "Post jobs, internships and hackathons.", icon: FaBriefcase },
  { to: "/companies/create", label: "Create Company", text: "Add placement details for a company.", icon: FaBuilding },
  { to: "/teacher-students", label: "Students", text: "Browse students and connect with them.", icon: FaUserGraduate },
  { to: "/teacher-profile", label: "Profile", text: "Keep your details and skills up to date.", icon: FaUser },
];

function StatCard({ label, value, loading }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-purple-600">
      <p className="text-4xl font-bold text-gray-800">
        {loading ? "-" : value}
      </p>
      <p className="text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function TeacherDashboard() {

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const load = async () => {

      const headers = { Authorization: `Bearer ${token}` };

      const [p, c, w, u] = await Promise.allSettled([
        axios.get(`${API}/profile`, { headers }),
        axios.get(`${API}/lms/courses/my-courses`, { headers }),
        axios.get(`${API}/webinars`, { headers }),
        axios.get(`${API}/users`, { headers }),
      ]);

      if (p.status === "fulfilled") setProfile(p.value.data);
      if (c.status === "fulfilled") setCourses(c.value.data);
      if (w.status === "fulfilled") setWebinars(w.value.data);
      if (u.status === "fulfilled") {
        setStudents(u.value.data.filter((x) => x.role === "student"));
      }

      setLoading(false);
    };

    load();

  }, [token]);

  const firstName = (profile?.name || "Teacher").split(" ")[0];
  const published = courses.filter((course) => course.isPublished).length;

  const handleConnect = (student) => {
    navigate("/teacher-chat", { state: { selectedUser: student } });
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <TeacherSidebar />

      <div className="flex-1">

        <RoleTopbar
          title="Teacher Dashboard"
          color="text-purple-700"
        />

        <div className="p-8 space-y-10">

          {/* Welcome card */}
          <div className="rounded-3xl bg-gradient-to-r from-purple-600 to-purple-800 p-8 text-white shadow-lg">

            <h1 className="text-4xl font-bold">
              Welcome back, {firstName}
            </h1>

            <p className="mt-2 text-purple-100 max-w-2xl">
              Create courses, share opportunities and support your
              students from one place.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                to="/create-course"
                className="rounded-full bg-white px-6 py-3 font-semibold text-purple-700 hover:bg-purple-50 transition"
              >
                Create a course
              </Link>

              <Link
                to="/teacher-students"
                className="rounded-full border border-white/60 px-6 py-3 font-semibold hover:bg-white/10 transition"
              >
                View students
              </Link>

            </div>

          </div>

          {/* Numbers */}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total courses" value={courses.length} loading={loading} />
            <StatCard label="Published courses" value={published} loading={loading} />
            <StatCard label="Webinars scheduled" value={webinars.length} loading={loading} />
            <StatCard label="Students on campus" value={students.length} loading={loading} />
          </div>

          {/* Quick actions */}
          <div>

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              Quick actions
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

              {quickActions.map(({ to, label, text, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="group bg-white rounded-2xl shadow-md p-6 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
                    <Icon />
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-gray-800">
                    {label}
                  </h3>

                  <p className="mt-1 text-gray-500">{text}</p>
                </Link>
              ))}

            </div>

          </div>

          {/* Recent courses */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <div className="flex items-center justify-between mb-4">

              <h2 className="text-2xl font-bold text-gray-800">
                Your recent courses
              </h2>

              <Link
                to="/create-course"
                className="font-semibold text-purple-700 hover:underline"
              >
                Create new
              </Link>

            </div>

            {courses.length === 0 ? (

              <p className="text-gray-500">
                {loading ? "Loading..." : "You have not created any courses yet."}
              </p>

            ) : (

              <ul className="divide-y">
                {courses.slice(0, 4).map((course) => (
                  <li key={course._id} className="py-3 flex items-center justify-between gap-4">

                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 truncate">
                        {course.title}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {course.category || "General"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        course.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {course.isPublished ? "Published" : "Draft"}
                    </span>

                  </li>
                ))}
              </ul>

            )}

          </div>

          {/* Students preview */}
          <div>

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-bold text-gray-800">
                Students you can connect with
              </h2>

              <Link
                to="/teacher-students"
                className="font-semibold text-purple-700 hover:underline"
              >
                View all students
              </Link>

            </div>

            {students.length === 0 ? (

              <div className="rounded-2xl bg-white p-6 text-gray-500 shadow">
                {loading ? "Loading students..." : "No students have joined yet."}
              </div>

            ) : (

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {students.slice(0, 3).map((student) => (
                  <StudentCard
                    key={student._id}
                    student={student}
                    accent="purple"
                    onConnect={handleConnect}
                  />
                ))}
              </div>

            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default TeacherDashboard;
