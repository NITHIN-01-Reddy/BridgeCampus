import React from "react";


function RoleTopbar({ title, color }) {
  return (
    <div className="bg-white shadow-md p-4 flex justify-between">

      <h2 className={`text-2xl font-bold ${color}`}>
        {title}
      </h2>
      

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </div>
  );
}

export default RoleTopbar;