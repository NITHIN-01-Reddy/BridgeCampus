
import React from "react";

import {
  FaHome,
  FaComments,
  FaVideo,
  FaBriefcase,
  FaUser,
  FaProjectDiagram,
  FaBrain,
  FaUsers,
  FaBook,
  FaRobot,
  FaUserFriends, FaGraduationCap
} from "react-icons/fa";

import { Link } from "react-router-dom";

function StudentSidebar() {
  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        BridgeCampus
      </h1>

      <nav className="space-y-6">

        <Link
          to="/student-dashboard"
          className="flex items-center gap-4"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/student-feed"
          className="flex items-center gap-4"
        >
          <FaProjectDiagram />
          Feed
        </Link>
        <Link
  to="/student/bridge-ai"
  className="flex items-center gap-4"
>
  <FaRobot />
  BridgeAI
</Link>

        <Link
          to="/student-chat"
          className="flex items-center gap-4"
        >
          <FaComments />
          Chat
        </Link>

        <Link
          to="/student-webinars"
          className="flex items-center gap-4"
        >
          <FaVideo />
          Webinars
        </Link>

        <Link
          to="/student-jobs"
          className="flex items-center gap-4"
        >
          <FaBriefcase />
          Jobs Portal
        </Link>

        <Link
  to="/knn-predictor"
  className="flex items-center gap-4"
>
  <FaBrain />
   Career Predictor
</Link>

<Link
  to="/alumni-mentorship"
  className="flex items-center gap-4"
>
  <FaUserFriends />
  Alumni Mentorship
</Link>

        <Link
  to="/mentor-recommendations"
  className="flex items-center gap-4"
>
  <FaBrain />
  AI Mentors
</Link>
<Link
  to="/alumni-recommendations"
  className="flex items-center gap-4"
>
  <FaUsers />
  AI Alumni
</Link>
    <Link
to="/job-recommendations"
className="
flex
items-center
gap-4
"
>
<FaBriefcase />
AI Jobs
</Link>
<Link
to="/course-recommendations"
className="
flex
items-center
gap-4
"
>
<FaBook />
AI Courses
</Link>

<Link
  to="/courses"
  className="flex items-center gap-4"
>
  📚 Courses
</Link>
<Link
    to="/companies"
    className="flex items-center gap-4"
>
    🏢 Companies
</Link>

        <Link
          to="/student-profile"
          className="flex items-center gap-4"
        >
          <FaUser />
          Profile
        </Link>

    


      </nav>
    </div>
  );
}

export default StudentSidebar;

