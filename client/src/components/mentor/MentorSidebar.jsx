import React from "react";
import {
  FaHome,
  FaComments,
  FaVideo,
  FaProjectDiagram,
  FaUserGraduate,
  FaUser,
  FaBriefcase ,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function MentorSidebar() {
  return (
    <div className="w-64 min-h-screen bg-green-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        BridgeCampus
      </h1>

      <nav className="space-y-6">

        <Link
          to="/mentor-dashboard"
          className="flex items-center gap-4"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/mentor-feed"
          className="flex items-center gap-4"
        >
          <FaProjectDiagram />
          Feed
        </Link>
        <Link
  to="/mentor-courses"
  className="flex items-center gap-4"
>
  📚 My Courses
</Link>

<Link
  to="/create-course"
  className="flex items-center gap-4"
>
  ➕ Create Course
</Link>
<Link
    to="/companies/create"
    className="flex items-center gap-4"
>
    🏢 Create Company
</Link>
<Link
    to="/companies"
    className="flex items-center gap-4"
>
    🏢 My Companies
</Link>

        <Link
          to="/mentor-chat"
          className="flex items-center gap-4"
        >
          <FaComments />
          Chat
        </Link>

        <Link
          to="/mentor-webinars"
          className="flex items-center gap-4"
        >
          <FaVideo />
          Create Webinar
        </Link>

        <Link
          to="/mentor-students"
          className="flex items-center gap-4"
        >
          <FaUserGraduate />
          Student Mentoring
        </Link>
        <Link
  to="/mentor-jobs"
  className="flex items-center gap-4"
>
  <FaBriefcase />
  Opportunities
</Link>

        <Link
          to="/mentor-profile"
          className="flex items-center gap-4"
        >
          <FaUser />
          Profile
        </Link>

      </nav>
    </div>
  );
}

export default MentorSidebar;