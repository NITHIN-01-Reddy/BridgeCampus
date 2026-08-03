import React from "react";
import { Link } from "react-router-dom";

function StudentCourseCard({ course }) {

  return (

    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

      <img
        src={
          course.thumbnail ||
          "https://placehold.co/600x300?text=Course"
        }
        alt={course.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">

          {course.title}

        </h2>

        <p className="text-gray-500 mt-1">

          {course.category}

        </p>

        <p className="mt-3 text-gray-600 line-clamp-3">

          {course.description}

        </p>

        <div className="mt-5">

          <p className="text-sm">

            👨‍🏫 {course.teacherName}

          </p>

          <p className="text-sm text-gray-500">

            {course.teacherRole}

          </p>

        </div>

        <div className="mt-6">

          <Link
            to={`/course/${course._id}`}
            className="block text-center bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
          >
            Open Course
          </Link>

        </div>

      </div>

    </div>

  );

}

export default StudentCourseCard;