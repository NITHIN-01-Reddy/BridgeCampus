import React, { useEffect, useState } from "react";
import axios from "axios";

import StudentSidebar from "../../components/student/StudentSidebar";
import MentorSidebar from "../../components/mentor/MentorSidebar";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";
import AlumniSidebar from "../../components/alumni/AlumniSidebar";

import RoleTopbar from "../../components/RoleTopbar";

function WebinarPage() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [webinars, setWebinars] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    meetingLink: "",
  });

  const canCreate =
    role === "mentor" ||
    role === "teacher" ||
    role === "admin";

  const fetchWebinars = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/webinars",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWebinars(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWebinars();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateWebinar = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/webinars",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Webinar Created Successfully");

      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        meetingLink: "",
      });

      fetchWebinars();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to create webinar"
      );
    }
  };

  const renderSidebar = () => {
    switch (role) {
      case "student":
        return <StudentSidebar />;

      case "mentor":
        return <MentorSidebar />;

      case "teacher":
        return <TeacherSidebar />;

      case "alumni":
        return <AlumniSidebar />;

      default:
        return null;
    }
  };

  const dashboardTitle =
    role.charAt(0).toUpperCase() +
    role.slice(1) +
    " Webinar Portal";

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {renderSidebar()}

      <div className="flex-1">

        <RoleTopbar
          title={dashboardTitle}
          color="text-blue-600"
        />

        <div className="p-8">

          {/* Create Webinar Form */}

          {canCreate && (
            <div className="bg-white shadow-lg rounded-2xl p-6 mb-8">

              <h2 className="text-2xl font-bold mb-6">
                Create Webinar
              </h2>

              <form
                onSubmit={handleCreateWebinar}
                className="grid md:grid-cols-2 gap-4"
              >

                <input
                  type="text"
                  name="title"
                  placeholder="Webinar Title"
                  value={formData.title}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="url"
                  name="meetingLink"
                  placeholder="Google Meet / Zoom Link"
                  value={formData.meetingLink}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                />

                <textarea
                  name="description"
                  placeholder="Webinar Description"
                  value={formData.description}
                  onChange={handleChange}
                  className="border p-3 rounded-lg md:col-span-2"
                  rows="4"
                  required
                />

                <button
                  type="submit"
                  className="bg-blue-600 text-white py-3 rounded-lg md:col-span-2"
                >
                  Create Webinar
                </button>

              </form>

            </div>
          )}

          {/* Webinar List */}

          <h2 className="text-3xl font-bold mb-6">
            Upcoming Webinars
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {webinars.map((webinar) => (

              <div
                key={webinar._id}
                className="bg-white shadow-lg rounded-2xl p-6"
              >

                <h3 className="text-xl font-bold mb-3">
                  {webinar.title}
                </h3>

                <p className="text-gray-600 mb-4">
                  {webinar.description}
                </p>

                <p className="mb-2">
                  <strong>Date:</strong>{" "}
                  {webinar.date}
                </p>

                <p className="mb-2">
                  <strong>Time:</strong>{" "}
                  {webinar.time}
                </p>

                <p className="mb-4">
                  <strong>Created By:</strong>{" "}
                  {webinar.createdBy}
                </p>

                <a
                  href={webinar.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Join Webinar
                </a>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default WebinarPage;