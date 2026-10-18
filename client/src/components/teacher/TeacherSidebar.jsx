import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaProjectDiagram,
  FaComments,
  FaBook,
  FaBriefcase,
  FaBuilding,
  FaUserGraduate,
  FaUser,
} from "react-icons/fa";

const menu = [
  { to: "/teacher-dashboard", label: "Dashboard", icon: FaHome },
  { to: "/teacher-feed", label: "Feed", icon: FaProjectDiagram },
  { to: "/teacher-chat", label: "Chat", icon: FaComments },
  { to: "/create-course", label: "Create Course", icon: FaBook },
  { to: "/teacher-jobs", label: "Create Opportunity", icon: FaBriefcase },
  { to: "/companies/create", label: "Create Company", icon: FaBuilding },
  { to: "/teacher-students", label: "Students", icon: FaUserGraduate },
  { to: "/teacher-profile", label: "Profile", icon: FaUser },
];

function TeacherSidebar() {
  const { pathname } = useLocation();

  return (
    <div className="w-64 min-h-screen bg-purple-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        BridgeCampus
      </h1>

      <nav className="space-y-2">

        {menu.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;

          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-4 rounded-xl px-4 py-3 transition ${
                active
                  ? "bg-white/20 font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              <Icon />
              {label}
            </Link>
          );
        })}

      </nav>
    </div>
  );
}

export default TeacherSidebar;
