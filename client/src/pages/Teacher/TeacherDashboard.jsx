import React, { useEffect, useState } from "react";
import axios from "axios";

import TeacherSidebar from "../../components/teacher/TeacherSidebar";
import RoleTopbar from "../../components/RoleTopbar";

function TeacherDashboard() {

  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({
    totalCourses: 0,
    publishedCourses: 0,
    webinars: 0,
    students: 0,
  });

  const [recentCourses, setRecentCourses] = useState([]);
  const [recentWebinars, setRecentWebinars] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {

    try {

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [
        courseRes,
        webinarRes,
        userRes,
      ] = await Promise.all([

        axios.get(
          "http://localhost:5000/api/lms/courses/my-courses",
          { headers }
        ),

        axios.get(
          "http://localhost:5000/api/webinars",
          { headers }
        ),

        axios.get(
          "http://localhost:5000/api/users",
          { headers }
        ),

      ]);

      const courses = courseRes.data;
      const webinars = webinarRes.data;
      const users = userRes.data;

      const students = users.filter(
        (user) => user.role === "student"
      );

      setStats({
        totalCourses: courses.length,
        publishedCourses: courses.filter(
          (course) => course.isPublished
        ).length,
        webinars: webinars.length,
        students: students.length,
      });

      setRecentCourses(courses.slice(0, 5));
      setRecentWebinars(webinars.slice(0, 5));

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      <TeacherSidebar />

      <div className="flex-1">

        <RoleTopbar
          title="Teacher Dashboard"
          color="text-purple-600"
        />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-purple-600">
            Welcome Teacher 👋
          </h1>

          <p className="text-gray-600 mt-2 mb-8">
            Monitor your courses, webinars and student learning.
          </p>

          {/* Statistics */}

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-10">

            <div className="bg-white rounded-xl shadow-md p-6">

              <div className="text-4xl">📚</div>

              <h2 className="text-3xl font-bold mt-4">
                {stats.totalCourses}
              </h2>

              <p className="text-gray-500 mt-2">
                Total Courses
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-md p-6">

              <div className="text-4xl">✅</div>

              <h2 className="text-3xl font-bold mt-4">
                {stats.publishedCourses}
              </h2>

              <p className="text-gray-500 mt-2">
                Published Courses
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-md p-6">

              <div className="text-4xl">🎥</div>

              <h2 className="text-3xl font-bold mt-4">
                {stats.webinars}
              </h2>

              <p className="text-gray-500 mt-2">
                Webinars
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-md p-6">

              <div className="text-4xl">👨‍🎓</div>

              <h2 className="text-3xl font-bold mt-4">
                {stats.students}
              </h2>

              <p className="text-gray-500 mt-2">
                Students
              </p>

            </div>

          </div>

          {/* Recent Activity */}

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Recent Courses */}

            <div className="bg-white rounded-xl shadow-md p-6">

              <h2 className="text-2xl font-bold mb-5">
                Recent Courses
              </h2>

              {
                recentCourses.length === 0 ? (

                  <p className="text-gray-500">
                    No courses created yet.
                  </p>

                ) : (

                  recentCourses.map((course) => (

                    <div
                      key={course._id}
                      className="border-b py-3"
                    >

                      <h3 className="font-semibold text-lg">
                        {course.title}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {course.category}
                      </p>

                      <span
                        className={`inline-block mt-2 px-3 py-1 rounded-full text-xs ${
                          course.isPublished
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {course.isPublished
                          ? "Published"
                          : "Draft"}
                      </span>

                    </div>

                  ))

                )
              }

            </div>

            {/* Recent Webinars */}

            <div className="bg-white rounded-xl shadow-md p-6">

              <h2 className="text-2xl font-bold mb-5">
                Upcoming Webinars
              </h2>

              {
                recentWebinars.length === 0 ? (

                  <p className="text-gray-500">
                    No webinars available.
                  </p>

                ) : (

                  recentWebinars.map((webinar) => (

                    <div
                      key={webinar._id}
                      className="border-b py-3"
                    >

                      <h3 className="font-semibold text-lg">
                        {webinar.title}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {webinar.date}
                      </p>

                    </div>

                  ))

                )
              }

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default TeacherDashboard;