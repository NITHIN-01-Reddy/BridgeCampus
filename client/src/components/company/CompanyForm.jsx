import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CompanyForm() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    logo: "",
    website: "",
    email: "",
    industry: "",
    location: "",
    founded: "",
    size: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/placement/companies",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Company Created Successfully");

      navigate("/companies");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Failed to create company"
      );

    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="space-y-5"
    >

      <input
        type="text"
        name="name"
        placeholder="Company Name"
        className="w-full border rounded-lg p-3"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="logo"
        placeholder="Logo URL"
        className="w-full border rounded-lg p-3"
        value={formData.logo}
        onChange={handleChange}
      />

      <input
        type="text"
        name="website"
        placeholder="Website"
        className="w-full border rounded-lg p-3"
        value={formData.website}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Company Email"
        className="w-full border rounded-lg p-3"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="industry"
        placeholder="Industry"
        className="w-full border rounded-lg p-3"
        value={formData.industry}
        onChange={handleChange}
      />

      <input
        type="text"
        name="location"
        placeholder="Location"
        className="w-full border rounded-lg p-3"
        value={formData.location}
        onChange={handleChange}
      />

      <input
        type="text"
        name="founded"
        placeholder="Founded Year"
        className="w-full border rounded-lg p-3"
        value={formData.founded}
        onChange={handleChange}
      />

      <input
        type="text"
        name="size"
        placeholder="Company Size"
        className="w-full border rounded-lg p-3"
        value={formData.size}
        onChange={handleChange}
      />

      <textarea
        rows="5"
        name="description"
        placeholder="Company Description"
        className="w-full border rounded-lg p-3"
        value={formData.description}
        onChange={handleChange}
      />

      <button
        type="submit"
        className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
      >
        Create Company
      </button>

    </form>
  );
}

export default CompanyForm;