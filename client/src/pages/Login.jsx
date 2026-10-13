import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import RegisterModal from "../components/auth/RegisterModal";


function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      localStorage.setItem("token", res.data.token);
localStorage.setItem("role", res.data.role);
localStorage.setItem("userId", res.data._id);
localStorage.setItem("name", res.data.name);


      alert("Login Successful");

      // Role-based redirect
      if (res.data.role === "admin") {
        navigate("/admin-dashboard");
      } else if (res.data.role === "student") {
       if (res.data.isEnrolled) {
        navigate("/student-dashboard");
       } else {
        navigate("/student-home");
       }
      } else if (res.data.role === "mentor") {
        navigate("/mentor-dashboard");
      } else if (res.data.role === "teacher") {
        navigate("/teacher-dashboard");
      } else if (res.data.role === "alumni") {
        navigate("/alumni-dashboard");
      }

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
  <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-indigo-100">

    {/* Background Blur */}

    <div className="absolute inset-0 -z-10">

      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl animate-pulse"></div>

      <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl animate-pulse"></div>

      <div className="absolute bottom-0 left-1/2 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl animate-pulse"></div>

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
          linear-gradient(to right,#000 1px,transparent 1px),
          linear-gradient(to bottom,#000 1px,transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

    </div>

    <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">

      <div className="grid w-full overflow-hidden rounded-[32px] border border-white/40 bg-white/60 shadow-2xl backdrop-blur-2xl lg:grid-cols-2">

        {/* LEFT */}

        <div className="hidden bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700 p-14 text-white lg:flex lg:flex-col lg:justify-between">

          <div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl font-bold">

              BC

            </div>

            <h1 className="mt-8 text-5xl font-black leading-tight">

              BridgeCampus

            </h1>

            <p className="mt-5 text-lg text-sky-100 leading-8">

              AI Powered Campus Collaboration Platform

            </p>

          </div>

          <div className="space-y-5">

            {[
              "AI Career Guidance",
              "Connect with Mentors",
              "Attend Live Webinars",
              "Build Amazing Projects",
              "Get Placement Ready",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <div className="h-3 w-3 rounded-full bg-cyan-300"></div>

                <span className="text-lg">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center justify-center p-8 md:p-14">

          <div className="w-full max-w-md">

            <div className="mb-10 text-center">

              <h2 className="text-4xl font-black text-slate-900">

                Welcome Back 👋

              </h2>

              <p className="mt-3 text-slate-500">

                Login to continue your learning journey.

              </p>

            </div>

            <form
              onSubmit={handleLogin}
              className="space-y-6"
            >

              <div>

                <label className="mb-2 block font-medium text-slate-700">

                  Email

                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
                />

              </div>

              <div>

  <label className="mb-2 block font-medium text-slate-700">
    Password
  </label>

  <div className="relative">

    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="Enter password"
      onChange={handleChange}
      required
      className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 pr-14 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-600"
    >
      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>

  </div>

</div>

              <div>

                <label className="mb-2 block font-medium text-slate-700">

                  Role

                </label>

                <select
                  name="role"
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="mentor">Mentor</option>
                  <option value="alumni">Alumni</option>
                  <option value="admin">Admin</option>
                </select>

              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl"
              >

                Login

              </button>

              

            </form>

            <p className="mt-8 text-center text-slate-500">
              New user? Click here!{" "}
              <button
                type="button"
                onClick={() => setShowRegister(true)}
                className="font-semibold text-sky-600 hover:text-sky-700 hover:underline"
              >
                Register
              </button>
            </p>

            {showRegister && (
              <RegisterModal onClose={() => setShowRegister(false)} />
            )}

          </div>

        </div>

      </div>

    </div>

  </div>
);
}

export default Login;