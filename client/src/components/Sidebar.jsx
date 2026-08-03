import React from "react";
import {
  FaHome,
  FaProjectDiagram,
  FaComments,
  FaVideo,
  FaBriefcase,
  FaUserFriends,
  FaUser,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        BridgeCampus
      </h1>

      <nav className="space-y-6">

        <Link
          to="/student-dashboard"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/feed"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaProjectDiagram />
          Project Feed
        </Link>

        <Link
          to="/chat"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaComments />
          Chat
        </Link>

        <Link
          to="/webinars"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaVideo />
          Webinars
        </Link>

        <Link
          to="/jobs"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaBriefcase />
          Job Portal
        </Link>

        <Link
          to="/alumni"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaUserFriends />
          Alumni Network
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-4 hover:text-yellow-300"
        >
          <FaUser />
          Profile
        </Link>

      </nav>
    </div>
  );
}

export default Sidebar;