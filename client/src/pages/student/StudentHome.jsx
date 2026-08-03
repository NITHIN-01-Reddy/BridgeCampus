import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const courses = [
  {
    title: "MERN Stack Development",
    description:
      "Full stack web development using MongoDB, Express, React, Node.js",
  },
  {
    title: "DevOps Engineering",
    description:
      "CI/CD, Docker, Kubernetes, Jenkins, AWS basics",
  },
  {
    title: "Data Science",
    description:
      "Python, ML, Data Analysis, AI fundamentals",
  },
];

function StudentHome() {
  const navigate = useNavigate();

  const handleEnroll = async (courseName) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/auth/enroll",
        {
          courseName,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Course Enrolled Successfully");

      navigate("/student-dashboard");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Enrollment Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
        Welcome Student
      </h1>

      <h2 className="text-2xl font-semibold text-center mb-8">
        Choose Your Learning Path
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">
              {course.title}
            </h3>

            <p className="text-gray-600 mb-6">
              {course.description}
            </p>

            <button
              onClick={() =>
                handleEnroll(course.title)
              }
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Enroll Now
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default StudentHome;