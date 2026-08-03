import React from "react";
import axios from "axios";

function JobCard({ job }) {

  const role = localStorage.getItem("role");

  const userName = localStorage.getItem("name");

  const canDelete =
    role === "admin" ||
    job.postedBy === userName;

  // Save Opportunity

  const saveJob = async () => {

    try {

      const token =
        localStorage.getItem("token");

      await axios.post(

        `http://localhost:5000/api/saved-jobs/${job._id}`,

        {},

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      alert("Job Saved");

    } catch (error) {

      console.log(error);

    }

  };

  // Delete Opportunity

  const deleteJob = async () => {

    try {

      const token =
        localStorage.getItem("token");

      await axios.delete(

        `http://localhost:5000/api/jobs/${job._id}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      alert("Deleted Successfully");

      window.location.reload();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold">
        {job.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {job.company}
      </p>

      <p className="mt-2">
        {job.opportunityType}
      </p>

      <p className="mt-2">
        📍 {job.location}
      </p>

      <p className="mt-3 text-gray-700">
        {job.description}
      </p>

      <div className="mt-4">

        <p>
          Posted By{" "}
          <span className="font-semibold">
            {job.postedBy}
          </span>
        </p>

        <p className="text-sm text-gray-500">
          {job.postedByRole}
        </p>

      </div>

      {/* Buttons */}

      <div className="flex gap-3 mt-5">

        <a
          href={job.applyLink}
          target="_blank"
          rel="noreferrer"
        >
          <button className="bg-green-600 text-white px-5 py-2 rounded-lg">

            Apply Now

          </button>
        </a>

        <button
          onClick={saveJob}
          className="bg-yellow-500 text-white px-5 py-2 rounded-lg"
        >
          Save
        </button>

        {

          canDelete && (

            <button
              onClick={deleteJob}
              className="bg-red-600 text-white px-5 py-2 rounded-lg"
            >

              Delete

            </button>

          )

        }

      </div>

    </div>

  );

}

export default JobCard;