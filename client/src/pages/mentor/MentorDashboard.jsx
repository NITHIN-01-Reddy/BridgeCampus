import React, { useEffect, useState } from "react";
import axios from "axios";

import MentorSidebar from "../../components/mentor/MentorSidebar";
import RoleTopbar from "../../components/RoleTopbar";

function MentorDashboard() {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({
    totalCourses: 0,
    publishedCourses: 0,
    companies: 0,
    webinars: 0,
  });

  const [recentCourses, setRecentCourses] = useState([]);
  const [recentCompanies, setRecentCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [courseRes, companyRes, webinarRes] = await Promise.all([
        axios.get(
          "http://localhost:5000/api/lms/courses/my-courses",
          { headers }
        ),
        axios.get(
          "http://localhost:5000/api/placement/companies",
          { headers }
        ),
        axios.get(
          "http://localhost:5000/api/webinars",
          { headers }
        ),
      ]);

      const courses = courseRes.data;
      const companies = companyRes.data;
      const webinars = webinarRes.data;

      setStats({
        totalCourses: courses.length,
        publishedCourses: courses.filter(
          (course) => course.isPublished
        ).length,
        companies: companies.length,
        webinars: webinars.length,
      });

      setRecentCourses(courses.slice(0, 5));
      setRecentCompanies(companies.slice(0, 5));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen text-slate-800 antialiased font-sans">
      <MentorSidebar />

      <div className="flex-1 min-w-0 overflow-y-auto">
        <RoleTopbar
          title="Mentor Dashboard"
          color="text-emerald-600"
        />

        <div className="p-6 max-w-7xl mx-auto space-y-8">
          {/* Welcome Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Welcome Mentor 👋
              </h1>
              <p className="text-slate-500 mt-1.5 text-sm md:text-base">
                Monitor your courses, tracking companies, and scheduled webinars at a glance.
              </p>
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Total Courses */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Total Courses</span>
                <div className="p-2.5 bg-emerald-50 rounded-lg text-xl">📚</div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  {loading ? "..." : stats.totalCourses}
                </h2>
              </div>
            </div>

            {/* Published Courses */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Published Courses</span>
                <div className="p-2.5 bg-blue-50 rounded-lg text-xl">✅</div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  {loading ? "..." : stats.publishedCourses}
                </h2>
              </div>
            </div>

            {/* Companies Added */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Companies Added</span>
                <div className="p-2.5 bg-amber-50 rounded-lg text-xl">🏢</div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  {loading ? "..." : stats.companies}
                </h2>
              </div>
            </div>

            {/* Webinars */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Webinars</span>
                <div className="p-2.5 bg-purple-50 rounded-lg text-xl">🎥</div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  {loading ? "..." : stats.webinars}
                </h2>
              </div>
            </div>
          </div>

          {/* Data Splitting Lists */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Recent Courses Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Courses
                </h2>
              </div>
              
              <div className="p-6 divide-y divide-slate-100">
                {loading ? (
                  <p className="text-slate-400 text-center py-4 text-sm animate-pulse">Loading items...</p>
                ) : recentCourses.length === 0 ? (
                  <p className="text-slate-400 text-center py-4 text-sm">
                    No courses created yet.
                  </p>
                ) : (
                  recentCourses.map((course) => (
                    <div
                      key={course._id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-800 truncate text-base">
                          {course.title}
                        </h3>
                        <p className="text-slate-400 text-xs mt-0.5">
                          {course.category}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide shrink-0 ${
                          course.isPublished
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {course.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Companies Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Companies
                </h2>
              </div>

              <div className="p-6 divide-y divide-slate-100">
                {loading ? (
                  <p className="text-slate-400 text-center py-4 text-sm animate-pulse">Loading items...</p>
                ) : recentCompanies.length === 0 ? (
                  <p className="text-slate-400 text-center py-4 text-sm">
                    No companies added yet.
                  </p>
                ) : (
                  recentCompanies.map((company) => (
                    <div
                      key={company._id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-800 truncate text-base">
                          {company.name}
                        </h3>
                        <p className="text-slate-500 text-xs mt-0.5 flex items-center gap-1.5">
                          <span>📍 {company.location}</span>
                        </p>
                      </div>

                      <span className="inline-flex items-center px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium tracking-wide shrink-0">
                        {company.industry}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default MentorDashboard;