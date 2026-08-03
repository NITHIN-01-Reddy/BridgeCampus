import React from "react";
import {
  FaHome,
  FaBook,
  FaVideo,
  FaClipboardCheck,
  FaChartBar,
  FaUser,
  FaBriefcase,
  FaProjectDiagram,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function TeacherSidebar() {
  return (
    <div className="w-64 min-h-screen bg-purple-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        BridgeCampus
      </h1>

      <nav className="space-y-6">

        <Link
          to="/teacher-dashboard"
          className="flex items-center gap-4"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/teacher-courses"
          className="flex items-center gap-4"
        >
          <FaBook />
          Manage Courses
        </Link>

        <Link
          to="/teacher-webinars"
          className="flex items-center gap-4"
        >
          <FaVideo />
          Webinars
        </Link>

        <Link
                  to="/teacher-feed"
                  className="flex items-center gap-4"
                >
                  <FaProjectDiagram />
                  Feed
                </Link>

        <Link
          to="/teacher-reports"
          className="flex items-center gap-4"
        >
          <FaChartBar />
          Reports
        </Link>
        <Link
  to="/teacher-jobs"
  className="flex items-center gap-4"
>
  <FaBriefcase />
  Opportunities
</Link>
<Link
    to="/companies/create"
    className="flex items-center gap-4"
>
    🏢 Create Company
</Link>

        <Link
          to="/teacher-profile"
          className="flex items-center gap-4"
        >
          <FaUser />
          Profile
        </Link>

      </nav>
    </div>
  );
}

export default TeacherSidebar;