import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  User,
  Sparkles,
  Link2,
  BadgeCheck,
} from "lucide-react";

function MentorRecommendations() {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    fetchMentors();
  }, []);

  const fetchMentors = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/recommendations/mentors",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMentors(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleConnect = async (mentor) => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/connections/request",
      {
        receiverId: mentor._id,
        receiverRole: "mentor",
        message:
          "Hi! I'd like to connect with you through BridgeCampus.",
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Connection request sent successfully.");

    fetchMentors();

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Unable to send request."
    );
  }
};
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-slate-800">
          AI Mentor Recommendations
        </h1>

        <p className="mt-2 text-slate-500">
          Discover mentors who best match your skills and career goals.
        </p>

      </div>

      {/* Mentor Cards */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {mentors.map((item) => (

          <div
            key={item.mentor._id}
            className="group rounded-3xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >

            {/* Top */}

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white">

                  <User size={28} />

                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-800">
                    {item.mentor.name}
                  </h2>

                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">

                    <BadgeCheck
                      size={15}
                      className="text-indigo-500"
                    />

                    Mentor

                  </div>

                </div>

              </div>

              <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">

                {item.score}% Match

              </div>

            </div>

            {/* Skills */}

            <div className="mt-6">

              <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-700">

                <Sparkles
                  size={18}
                  className="text-indigo-500"
                />

                Skills

              </h3>

              <div className="flex flex-wrap gap-2">

                {item.mentor.skills
                  ?.split(",")
                  .map((skill, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700"
                    >
                      {skill.trim()}
                    </span>
                  ))}

              </div>

            </div>

            {/* Connect Button */}

            <button
              onClick={() => handleConnect(item.mentor)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >

              <Link2 size={18} />

              Connect+

            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MentorRecommendations;