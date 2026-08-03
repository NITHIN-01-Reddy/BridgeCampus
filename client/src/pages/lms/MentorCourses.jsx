import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import CourseCard from "../../components/lms/CourseCard";

function MentorCourses() {

  const token =
    localStorage.getItem("token");

  const [courses, setCourses] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchCourses();

  }, []);

  const fetchCourses = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/lms/courses/my-courses",

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="p-10">

        Loading...

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">

          My Courses

        </h1>

        <a
          href="/create-course"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          + Create Course
        </a>

      </div>

      {courses.length === 0 ? (

        <div className="bg-white rounded-xl shadow p-10 text-center">

          <h2 className="text-2xl font-semibold">

            No Courses Yet

          </h2>

          <p className="text-gray-500 mt-3">

            Create your first course.

          </p>

        </div>

      ) : (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {courses.map((course) => (

            <CourseCard
              key={course._id}
              course={course}
              refreshCourses={fetchCourses}
            />

          ))}

        </div>

      )}

    </div>

  );

}

export default MentorCourses;