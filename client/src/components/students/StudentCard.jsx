import React from "react";
import { FaEnvelope, FaBookOpen, FaLink } from "react-icons/fa";

// Full class names are written out so Tailwind can find them.
const THEMES = {
  orange: {
    avatar: "bg-orange-100 text-orange-700",
    pill: "bg-orange-50 text-orange-700 border border-orange-200",
    button:
      "bg-gradient-to-r from-orange-500 to-orange-700 hover:shadow-lg",
  },
  purple: {
    avatar: "bg-purple-100 text-purple-700",
    pill: "bg-purple-50 text-purple-700 border border-purple-200",
    button:
      "bg-gradient-to-r from-purple-500 to-purple-700 hover:shadow-lg",
  },
};

function StudentCard({ student, accent = "orange", onConnect }) {
  const theme = THEMES[accent] || THEMES.orange;

  const initial = (student.name || "S").trim().charAt(0).toUpperCase();
  const course =
    student.isEnrolled && student.enrolledCourse
      ? student.enrolledCourse
      : null;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col">

      {/* Name and email */}
      <div className="flex items-center gap-4">

        {student.profileImage ? (
          <img
            src={student.profileImage}
            alt=""
            className="h-14 w-14 rounded-full object-cover"
          />
        ) : (
          <div
            className={`h-14 w-14 rounded-full flex items-center justify-center text-xl font-bold ${theme.avatar}`}
          >
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="text-lg font-bold text-gray-800 truncate">
            {student.name}
          </h3>

          <p className="text-sm text-gray-500 flex items-center gap-2 truncate">
            <FaEnvelope className="shrink-0" />
            <span className="truncate">{student.email}</span>
          </p>
        </div>

      </div>

      {/* Enrolled course */}
      <div className="mt-5">

        <p className="text-xs text-gray-400 mb-2">
          Enrolled course
        </p>

        {course ? (
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${theme.pill}`}
          >
            <FaBookOpen />
            {course}
          </span>
        ) : (
          <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-500">
            Not enrolled yet
          </span>
        )}

      </div>

      {/* Connect */}
      <button
        onClick={() => onConnect(student)}
        className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white transition ${theme.button}`}
      >
        <FaLink />
        Connect
      </button>

    </div>
  );
}

export default StudentCard;
