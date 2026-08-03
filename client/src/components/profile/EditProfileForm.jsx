import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

function EditProfileForm() {

  const [formData, setFormData] =
    useState({

      bio: "",

      skills: "",

      linkedin: "",

      github: "",

      experience: "",

      resume: ""

    });

  const token =
    localStorage.getItem(
      "token"
    );

  // Load Current Profile

  const fetchProfile =
    async () => {

      try {

        const res =
          await axios.get(

            "http://localhost:5000/api/profile",

            {

              headers: {

                Authorization:
                  `Bearer ${token}`

              }

            }

          );

        setFormData({

          bio:
            res.data.bio || "",

          skills:
            res.data.skills || "",

          linkedin:
            res.data.linkedin || "",

          github:
            res.data.github || "",

          experience:
            res.data.experience || "",

          resume:
            res.data.resume || ""

        });

      }

      catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    fetchProfile();

  }, []);

  const handleChange =
    (e) => {

      setFormData({

        ...formData,

        [e.target.name]:
          e.target.value

      });

    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.put(

          "http://localhost:5000/api/profile",

          formData,

          {

            headers: {

              Authorization:
                `Bearer ${token}`

            }

          }

        );

        alert(
          "Profile Updated Successfully"
        );

      }

      catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="bg-white p-8 rounded-xl shadow">

      <h1 className="text-3xl font-bold mb-8">

        Edit Profile

      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <textarea
          name="bio"
          placeholder="Bio"
          value={formData.bio}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          rows="3"
        />

        <input
          type="text"
          name="skills"
          placeholder="Skills"
          value={formData.skills}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
  type="text"
  name="interests"
  placeholder="Interests"
  value={formData.interests}
  onChange={handleChange}
  className="w-full border p-3 rounded-lg"
/>

        <input
          type="text"
          name="experience"
          placeholder="Experience"
          value={formData.experience}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn URL"
          value={formData.linkedin}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="github"
          placeholder="GitHub URL"
          value={formData.github}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="resume"
          placeholder="Resume URL"
          value={formData.resume}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <button
          className="
          bg-blue-600
          text-white
          px-8
          py-3
          rounded-lg
          "
        >

          Save Changes

        </button>

      </form>

    </div>

  );

}

export default EditProfileForm;