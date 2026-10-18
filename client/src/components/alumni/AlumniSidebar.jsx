import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaProjectDiagram,
  FaComments,
  FaBriefcase,
  FaUserGraduate,
  FaUser,
} from "react-icons/fa";

const menu = [
  { to: "/alumni-dashboard", label: "Dashboard", icon: FaHome },
  { to: "/alumni-feed", label: "Feed", icon: FaProjectDiagram },
  { to: "/alumni-chat", label: "Chat", icon: FaComments },
  { to: "/alumni-jobs", label: "Opportunities", icon: FaBriefcase },
  { to: "/alumni-students", label: "Students", icon: FaUserGraduate },
  { to: "/alumni-profile", label: "Profile", icon: FaUser },
];

function AlumniSidebar() {
  const { pathname } = useLocation();

  return (
    <div className="w-64 min-h-screen bg-orange-700 text-white p-6">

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

export default AlumniSidebar;
