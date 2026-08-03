import React from "react";
import axios from "axios";

function CourseCard({

  course,

  refreshCourses,

}) {

  const token =
    localStorage.getItem("token");

  const publishCourse = async () => {

    try {

      await axios.patch(

        `http://localhost:5000/api/lms/courses/${course._id}/publish`,

        {},

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      refreshCourses();

    } catch (error) {

      console.log(error);

    }

  };

  const deleteCourse = async () => {

    if (
      !window.confirm(
        "Delete this course?"
      )
    ) return;

    try {

      await axios.delete(

        `http://localhost:5000/api/lms/courses/${course._id}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      refreshCourses();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <img

        src={
          course.thumbnail ||
          "https://placehold.co/600x300?text=Course"
        }

        alt={course.title}

        className="w-full h-48 object-cover"

      />

      <div className="p-6">

        <h2 className="text-xl font-bold">

          {course.title}

        </h2>

        <p className="text-gray-500 mt-2">

          {course.category}

        </p>

        <p className="text-gray-600 mt-3 line-clamp-3">

          {course.description}

        </p>

        <div className="mt-4">

          <span
            className={`px-3 py-1 rounded-full text-sm text-white ${
              course.isPublished
                ? "bg-green-600"
                : "bg-yellow-500"
            }`}
          >

            {course.isPublished
              ? "Published"
              : "Draft"}

          </span>

        </div>

        <div className="mt-6 flex gap-3">

          <button

            onClick={publishCourse}

            className="bg-blue-600 text-white px-4 py-2 rounded"

          >

            {course.isPublished
              ? "Unpublish"
              : "Publish"}

          </button>

          <button

            onClick={deleteCourse}

            className="bg-red-600 text-white px-4 py-2 rounded"

          >

            Delete

          </button>

        </div>

      </div>

    </div>

  );

}

export default CourseCard;