import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { Eye, EyeOff, X, Clock } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "student",
};

function RegisterModal({ onClose }) {
  const [formData, setFormData] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const firstField = useRef(null);

  useEffect(() => {
    firstField.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape" && !submitting) onClose();
    };
    window.addEventListener("keydown", onKey);

    // Stop the page behind the popup from scrolling
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, submitting]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await axios.post("http://localhost:5000/api/registration-requests", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      setSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not submit your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-title"
        className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="py-4 text-center" role="status">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <Clock size={32} />
            </div>

            <h2
              id="register-title"
              className="mt-6 text-2xl font-black text-slate-900"
            >
              Waiting for admin approval
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Thanks, {formData.name.split(" ")[0]}. Your request has been sent.
              You can log in with{" "}
              <span className="font-semibold text-slate-700">
                {formData.email}
              </span>{" "}
              once an admin approves it.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl"
            >
              Back to login
            </button>
          </div>
        ) : (
          <>
            <h2
              id="register-title"
              className="text-3xl font-black text-slate-900"
            >
              Create your account
            </h2>
            <p className="mt-2 text-slate-500">
              An admin will review your request before you can log in.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="mb-1.5 block font-medium text-slate-700"
                >
                  Name
                </label>
                <input
                  ref={firstField}
                  id="reg-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="mb-1.5 block font-medium text-slate-700"
                >
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="mb-1.5 block font-medium text-slate-700"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    required
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-confirm"
                  className="mb-1.5 block font-medium text-slate-700"
                >
                  Confirm password
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Type the password again"
                  autoComplete="new-password"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-role"
                  className="mb-1.5 block font-medium text-slate-700"
                >
                  Role
                </label>
                <select
                  id="reg-role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="mentor">Mentor</option>
                  <option value="alumni">Alumni</option>
                </select>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3.5 text-lg font-semibold text-white shadow-lg transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting…" : "Submit for approval"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default RegisterModal;
