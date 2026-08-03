import React, { useState } from "react";
import axios from "axios";

function JobForm({ fetchJobs }) {

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    opportunityType: "Job",
    location: "",
    skills:"",
    description: "",
    applyLink: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/jobs",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Opportunity posted successfully");

      setFormData({
        title: "",
        company: "",
        opportunityType: "Job",
        location: "",
        description: "",
        applyLink: "",
      });

      fetchJobs();

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-5">
        Create Opportunity
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <select
          name="opportunityType"
          value={formData.opportunityType}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        >
          <input
  type="text"
  name="skills"
  placeholder="Required Skills"
  value={formData.skills}
  onChange={handleChange}
  className="w-full border p-3 rounded-lg"
/>

          <option>Job</option>
          <option>Internship</option>
          <option>Hackathon</option>
          <option>Opportunity</option>

        </select>

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          rows="4"
          required
        />

        <input
          type="text"
          name="applyLink"
          placeholder="Apply Link"
          value={formData.applyLink}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Post Opportunity
        </button>

      </form>

    </div>

  );

}

export default JobForm;