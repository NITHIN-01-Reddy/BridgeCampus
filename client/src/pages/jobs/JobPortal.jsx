import React, { useEffect, useState } from "react";
import axios from "axios";

import JobForm from "../../components/jobs/JobForm";
import JobCard from "../../components/jobs/JobCard";

function JobPortal() {

  const role = localStorage.getItem("role");

  const [jobs, setJobs] = useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedType, setSelectedType] =
    useState("All");

  const canPost =
    role === "teacher" ||
    role === "mentor" ||
    role === "alumni";

  const fetchJobs = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/jobs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setJobs(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchJobs();

  }, []);

  // Search + Filter

  const filteredJobs = jobs.filter((job) => {

    const matchesSearch =

      job.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      ||

      job.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesType =

      selectedType === "All"

      ||

      job.opportunityType === selectedType;

    return matchesSearch && matchesType;

  });

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      {/* Job Form */}

      {canPost && (

        <div className="mb-10">

          <JobForm
            fetchJobs={fetchJobs}
          />

        </div>

      )}

      {/* Heading */}

      <h1 className="text-3xl font-bold mb-8">

        Opportunities

      </h1>

      {/* Search + Filter */}

      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Search opportunities..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="flex-1 border p-3 rounded-lg"
        />

        <select
          value={selectedType}
          onChange={(e) =>
            setSelectedType(
              e.target.value
            )
          }
          className="border p-3 rounded-lg"
        >

          <option value="All">
            All
          </option>

          <option value="Job">
            Job
          </option>

          <option value="Internship">
            Internship
          </option>

          <option value="Hackathon">
            Hackathon
          </option>

          <option value="Opportunity">
            Opportunity
          </option>

        </select>

      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-2 gap-6">

        {

          filteredJobs.length > 0 ?

          (

            filteredJobs.map((job) => (

              <JobCard
                key={job._id}
                job={job}
              />

            ))

          )

          :

          (

            <div className="text-gray-500 text-lg">

              No opportunities found.

            </div>

          )

        }

      </div>

    </div>

  );

}

export default JobPortal;

