import React from "react";
import {
  FaHome,
  FaComments,
  FaBriefcase,
  FaUserFriends,
  FaVideo,
  FaUser,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function AlumniSidebar() {
  return (
    <div className="w-64 min-h-screen bg-orange-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        BridgeCampus
      </h1>

      <nav className="space-y-6">

        <Link
          to="/alumni-dashboard"
          className="flex items-center gap-4"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/alumni-chat"
          className="flex items-center gap-4"
        >
          <FaComments />
          Chat
        </Link>

        <Link
          to="/alumni-jobs"
          className="flex items-center gap-4"
        >
          <FaBriefcase />
          Post Jobs
        </Link>

        <Link
          to="/alumni-network"
          className="flex items-center gap-4"
        >
          <FaUserFriends />
          Alumni Network
        </Link>

        <Link
          to="/alumni-webinars"
          className="flex items-center gap-4"
        >
          <FaVideo />
          Career Sessions
        </Link>

        <Link
          to="/alumni-profile"
          className="flex items-center gap-4"
        >
          <FaUser />
          Profile
        </Link>

      </nav>
    </div>
  );
}

export default AlumniSidebar;