import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  User,
  Sparkles,
  Link2,
  GraduationCap,
} from "lucide-react";

function AlumniRecommendations() {
  const [alumni, setAlumni] = useState([]);

  useEffect(() => {
    fetchAlumni();
  }, []);

  const fetchAlumni = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/recommendations/alumni",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAlumni(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleConnect = async (alumni) => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/connections/request",
      {
        receiverId: alumni._id,
        receiverRole: "alumni",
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

    fetchAlumni();

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Unable to send request."
    );
  }
};

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-slate-800">

          AI Alumni Recommendations

        </h1>

        <p className="mt-2 text-slate-500">

          Discover alumni who match your skills and career interests.

        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {alumni.map((item) => (

          <div
            key={item.alumni._id}
            className="group rounded-3xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >

            {/* Top */}

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white">

                  <User size={28} />

                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-800">

                    {item.alumni.name}

                  </h2>

                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">

                    <GraduationCap size={15} />

                    Alumni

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
                  className="text-sky-500"
                />

                Skills

              </h3>

              <div className="flex flex-wrap gap-2">

                {item.alumni.skills
                  ?.split(",")
                  .map((skill, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700"
                    >
                      {skill.trim()}
                    </span>
                  ))}

              </div>

            </div>

            {/* Connect Button */}

           <button
  onClick={() => handleConnect(item.alumni)}
  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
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

export default AlumniRecommendations;