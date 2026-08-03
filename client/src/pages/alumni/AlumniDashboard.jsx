import React from "react";

import AlumniSidebar from "../../components/alumni/AlumniSidebar";
import RoleTopbar from "../../components/RoleTopbar";

function AlumniDashboard() {
  return (
    <div className="flex bg-gray-100">

      <AlumniSidebar />

      <div className="flex-1">

        <RoleTopbar
  title="Alumni Dashboard"
  color="text-yellow-600"
/>

        <div className="p-8">

          <h1 className="text-4xl font-bold text-blue-600 mb-8">
            Alumni Dashboard
          </h1>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">
                Career Guidance
              </h2>

              <p className="text-gray-600">
                Guide students for placements
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">
                Job Referrals
              </h2>

              <p className="text-gray-600">
                Share hiring opportunities
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">
                Networking
              </h2>

              <p className="text-gray-600">
                Connect with students and mentors
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AlumniDashboard;