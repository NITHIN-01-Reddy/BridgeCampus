import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaProjectDiagram,
  FaComments,
  FaBriefcase,
  FaUserGraduate,
  FaUser,
  FaMapMarkerAlt,
} from "react-icons/fa";

import AlumniSidebar from "../../components/alumni/AlumniSidebar";
import RoleTopbar from "../../components/RoleTopbar";
import StudentCard from "../../components/students/StudentCard";

const API = "http://localhost:5000/api";

const quickActions = [
  { to: "/alumni-feed", label: "Feed", text: "See what the campus network is sharing.", icon: FaProjectDiagram },
  { to: "/alumni-chat", label: "Chat", text: "Talk to students in real time.", icon: FaComments },
  { to: "/alumni-jobs", label: "Opportunities", text: "Post jobs, internships and referrals.", icon: FaBriefcase },
  { to: "/alumni-students", label: "Students", text: "Browse students and connect with them.", icon: FaUserGraduate },
  { to: "/alumni-profile", label: "Profile", text: "Keep your details and skills up to date.", icon: FaUser },
];

function StatCard({ label, value, loading }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-orange-500">
      <p className="text-4xl font-bold text-gray-800">
        {loading ? "-" : value}
      </p>
      <p className="text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function AlumniDashboard() {

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const load = async () => {

      const headers = { Authorization: `Bearer ${token}` };

      const [p, j, u] = await Promise.allSettled([
        axios.get(`${API}/profile`, { headers }),
        axios.get(`${API}/jobs`, { headers }),
        axios.get(`${API}/users`, { headers }),
      ]);

      if (p.status === "fulfilled") setProfile(p.value.data);
      if (j.status === "fulfilled") setJobs(j.value.data);
      if (u.status === "fulfilled") {
        setStudents(u.value.data.filter((x) => x.role === "student"));
      }

      setLoading(false);
    };

    load();

  }, [token]);

  const firstName = (profile?.name || "Alumni").split(" ")[0];

  // jobs store the poster's name in postedBy
  const myJobs = jobs.filter((job) => job.postedBy === profile?.name).length;
  const enrolled = students.filter((s) => s.isEnrolled).length;

  const handleConnect = (student) => {
    navigate("/alumni-chat", { state: { selectedUser: student } });
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <AlumniSidebar />

      <div className="flex-1">

        <RoleTopbar
          title="Alumni Dashboard"
          color="text-orange-600"
        />

        <div className="p-8 space-y-10">

          {/* Welcome card */}
          <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-orange-700 p-8 text-white shadow-lg">

            <h1 className="text-4xl font-bold">
              Welcome back, {firstName}
            </h1>

            <p className="mt-2 text-orange-100 max-w-2xl">
              Guide students, share opportunities and stay connected
              with the next batch.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                to="/alumni-jobs"
                className="rounded-full bg-white px-6 py-3 font-semibold text-orange-700 hover:bg-orange-50 transition"
              >
                Post an opportunity
              </Link>

              <Link
                to="/alumni-students"
                className="rounded-full border border-white/60 px-6 py-3 font-semibold hover:bg-white/10 transition"
              >
                Meet students
              </Link>

            </div>

          </div>

          {/* Numbers */}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Opportunities you posted" value={myJobs} loading={loading} />
            <StatCard label="Opportunities on the portal" value={jobs.length} loading={loading} />
            <StatCard label="Students on campus" value={students.length} loading={loading} />
            <StatCard label="Students enrolled in a course" value={enrolled} loading={loading} />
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
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-xl text-orange-700">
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

          {/* Students preview */}
          <div>

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-bold text-gray-800">
                Students you can connect with
              </h2>

              <Link
                to="/alumni-students"
                className="font-semibold text-orange-700 hover:underline"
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
                    accent="orange"
                    onConnect={handleConnect}
                  />
                ))}
              </div>

            )}

          </div>

          {/* Latest opportunities */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <div className="flex items-center justify-between mb-4">

              <h2 className="text-2xl font-bold text-gray-800">
                Latest opportunities
              </h2>

              <Link
                to="/alumni-jobs"
                className="font-semibold text-orange-700 hover:underline"
              >
                See all
              </Link>

            </div>

            {jobs.length === 0 ? (

              <p className="text-gray-500">
                {loading ? "Loading..." : "No opportunities have been posted yet."}
              </p>

            ) : (

              <ul className="divide-y">
                {jobs.slice(0, 4).map((job) => (
                  <li key={job._id} className="py-3 flex items-center justify-between gap-4">

                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 truncate">
                        {job.title}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {job.company}
                      </p>
                    </div>

                    {job.location && (
                      <span className="flex items-center gap-2 text-sm text-gray-500 shrink-0">
                        <FaMapMarkerAlt />
                        {job.location}
                      </span>
                    )}

                  </li>
                ))}
              </ul>

            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default AlumniDashboard;
