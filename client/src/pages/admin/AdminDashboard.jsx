import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PendingApprovals from "../../components/admin/PendingApprovals";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("User Registered Successfully");

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "student",
      });

      // Refresh the table so the newly added user shows up immediately
      fetchUsers();
      setShowForm(false);

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  // ---- New: user list state (table view), does not touch logic above ----
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      setFetchError("");
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
    } catch (error) {
      setFetchError(
        error.response?.data?.message ||
        "Failed to load users"
      );
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesRole =
        roleFilter === "all" || u.role === roleFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [users, search, roleFilter]);

  const roleCounts = useMemo(() => {
    return users.reduce((acc, u) => {
      acc[u.role] = (acc[u.role] || 0) + 1;
      return acc;
    }, {});
  }, [users]);

  const roleBadgeStyles = {
    admin: "bg-violet-100 text-violet-700 border-violet-200",
    teacher: "bg-amber-100 text-amber-700 border-amber-200",
    mentor: "bg-teal-100 text-teal-700 border-teal-200",
    alumni: "bg-rose-100 text-rose-700 border-rose-200",
    student: "bg-sky-100 text-sky-700 border-sky-200",
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-1">
              Manage every account on BridgeCampus from one place.
            </p>
          </div>

          <div className="flex gap-3 self-start md:self-auto">
            <button
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <span className="text-lg leading-none">+</span>
              {showForm ? "Close form" : "Add user"}
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 bg-white text-red-600 border border-red-200 px-5 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Total Users
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {users.length}
            </p>
          </div>

          {["student", "teacher", "mentor", "alumni"].map((role) => (
            <div
              key={role}
              className="bg-white border border-slate-200 rounded-xl p-4"
            >
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide capitalize">
                {role}s
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {roleCounts[role] || 0}
              </p>
            </div>
          ))}
        </div>

        {/* Add user form (collapsible, same logic as before) */}
        {showForm && (
          <div className="bg-white shadow-sm border border-slate-200 rounded-2xl p-6 md:p-8 mb-8">

            <h2 className="text-xl font-semibold mb-6 text-slate-900">
              Register New User
            </h2>

            <form
              onSubmit={handleRegister}
              className="grid md:grid-cols-2 gap-6"
            >

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="mentor">Mentor</option>
                <option value="alumni">Alumni</option>
              </select>

              <button
                type="submit"
                className="md:col-span-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Register User
              </button>

            </form>

          </div>
        )}

        {/* Registrations waiting for approval */}
        <PendingApprovals onApproved={fetchUsers} />

        {/* Users table */}
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden">

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 flex-1">
              All Users
            </h2>

            <input
              type="text"
              placeholder="Search by name or email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All roles</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="mentor">Mentor</option>
              <option value="alumni">Alumni</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {loadingUsers ? (
            <p className="p-6 text-slate-500 text-sm">Loading users…</p>
          ) : fetchError ? (
            <p className="p-6 text-red-600 text-sm">{fetchError}</p>
          ) : filteredUsers.length === 0 ? (
            <p className="p-6 text-slate-500 text-sm">
              No users match your search.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
                  <tr>
                    <th className="px-5 py-3 font-medium">Name</th>
                    <th className="px-5 py-3 font-medium">Email</th>
                    <th className="px-5 py-3 font-medium">Role</th>
                    <th className="px-5 py-3 font-medium">Enrolled Course</th>
                    <th className="px-5 py-3 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {u.name}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {u.email}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${
                            roleBadgeStyles[u.role] ||
                            "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {u.enrolledCourse || "—"}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {u.createdAt
                          ? new Date(u.createdAt).toLocaleDateString()
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;

// import React, { useState } from "react";
// import axios from "axios";

// function AdminDashboard() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "student",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.post(
//         "http://localhost:5000/api/auth/register",
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       alert("User Registered Successfully");

//       setFormData({
//         name: "",
//         email: "",
//         password: "",
//         role: "student",
//       });

//     } catch (error) {
//       alert(
//         error.response?.data?.message ||
//         "Registration Failed"
//       );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">

//       <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">

//         <h1 className="text-3xl font-bold text-blue-600 mb-8 text-center">
//           Admin Dashboard
//         </h1>

//         <h2 className="text-xl font-semibold mb-6">
//           Register New User
//         </h2>

//         <form
//           onSubmit={handleRegister}
//           className="grid md:grid-cols-2 gap-6"
//         >

//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="border p-3 rounded-lg"
//             required
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email Address"
//             value={formData.email}
//             onChange={handleChange}
//             className="border p-3 rounded-lg"
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="border p-3 rounded-lg"
//             required
//           />

//           <select
//             name="role"
//             value={formData.role}
//             onChange={handleChange}
//             className="border p-3 rounded-lg"
//           >
//             <option value="student">Student</option>
//             <option value="teacher">Teacher</option>
//             <option value="mentor">Mentor</option>
//             <option value="alumni">Alumni</option>
//           </select>

//           <button
//             type="submit"
//             className="md:col-span-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
//           >
//             Register User
//           </button>

//         </form>

//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;