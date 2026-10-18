import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaSearch } from "react-icons/fa";

import TeacherSidebar from "../../components/teacher/TeacherSidebar";
import AlumniSidebar from "../../components/alumni/AlumniSidebar";
import RoleTopbar from "../../components/RoleTopbar";
import StudentCard from "../../components/students/StudentCard";

/*
  Students list for teachers and alumni.
  Shows every student as a card with name, email, enrolled course
  and a Connect button that opens the chat with that student.
*/
function StudentsPage() {

  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const isTeacher = role === "teacher";
  const accent = isTeacher ? "purple" : "orange";

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {

    try {

      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const onlyStudents = res.data
        .filter((user) => user.role === "student")
        .sort((a, b) =>
          (a.name || "").localeCompare(b.name || "")
        );

      setStudents(onlyStudents);

    } catch (err) {

      setError(
        err.response?.data?.message ||
          "Could not load the students. Please try again."
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const visibleStudents = useMemo(() => {

    const q = search.trim().toLowerCase();

    if (!q) return students;

    return students.filter((s) =>
      [s.name, s.email, s.enrolledCourse]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(q))
    );

  }, [students, search]);

  // Connect = open the chat with this student already selected
  const handleConnect = (student) => {
    navigate(isTeacher ? "/teacher-chat" : "/alumni-chat", {
      state: { selectedUser: student },
    });
  };

  const renderSidebar = () => {
    if (role === "teacher") return <TeacherSidebar />;
    if (role === "alumni") return <AlumniSidebar />;
    return null;
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {renderSidebar()}

      <div className="flex-1">

        <RoleTopbar
          title="Students"
          color={isTeacher ? "text-purple-700" : "text-orange-600"}
        />

        <div className="p-8">

          {/* Heading and search */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">

            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Students
              </h1>

              <p className="text-gray-500 mt-2">
                {students.length}{" "}
                {students.length === 1 ? "student" : "students"} on
                BridgeCampus. Connect with them to guide their journey.
              </p>
            </div>

            <div className="relative md:w-80">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email or course"
                className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-gray-200"
              />
            </div>

          </div>

          {/* Content */}
          {loading ? (

            <p className="text-gray-500">Loading students...</p>

          ) : error ? (

            <div className="rounded-2xl bg-white p-6 shadow">
              <p className="text-red-600">{error}</p>

              <button
                onClick={fetchStudents}
                className="mt-4 rounded-lg bg-gray-800 px-4 py-2 text-white"
              >
                Try again
              </button>
            </div>

          ) : visibleStudents.length === 0 ? (

            <div className="rounded-2xl bg-white p-8 text-center shadow">
              <p className="text-gray-500">
                {students.length === 0
                  ? "No students have joined yet."
                  : "No student matches your search."}
              </p>
            </div>

          ) : (

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {visibleStudents.map((student) => (
                <StudentCard
                  key={student._id}
                  student={student}
                  accent={accent}
                  onConnect={handleConnect}
                />
              ))}

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default StudentsPage;
