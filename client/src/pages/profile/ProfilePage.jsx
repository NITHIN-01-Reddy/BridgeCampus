import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";
import EditProfileForm
from "../../components/profile/EditProfileForm";
import ProfileImageUpload
from "../../components/profile/ProfileImageUpload";
import ResumeUpload
from "../../components/profile/ResumeUpload";

function ProfilePage() {

  const [profile, setProfile] =
    useState({});

  const fetchProfile =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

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

        setProfile(
          res.data
        );

      }

      catch (error) {

        console.log(
          error
        );

      }

    };

  useEffect(() => {

    fetchProfile();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        {/* Header */}

        <div className="flex items-center gap-6 mb-8">

          <img
            src={
              profile.profileImage ||

              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }

            alt="profile"

            className="w-32 h-32 rounded-full border-4 border-blue-500"
          />
          

          <div>

            <h1 className="text-4xl font-bold">

              {profile.name}

            </h1>

            <p className="text-gray-500 mt-2">

              {profile.email}

            </p>

            <p className="text-blue-600 font-semibold mt-2">

              {profile.role}

            </p>

          </div>
          <ProfileImageUpload />

        </div>

        {/* Bio */}

        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-3">

            Bio

          </h2>

          <p className="text-gray-700">

            {profile.bio || "No bio added"}

          </p>

        </div>

        {/* Skills */}

        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-3">

            Skills

          </h2>

          <p className="text-gray-700">

            {profile.skills || "No skills added"}

          </p>

        </div>

        {/* Experience */}

        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-3">

            Experience

          </h2>

          <p className="text-gray-700">

            {profile.experience || "No experience added"}

          </p>

        </div>

        {/* Social Links */}

        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-4">

            Social Profiles

          </h2>

          <div className="space-y-3">

            <div>

              <span className="font-semibold">

                LinkedIn:

              </span>

              {" "}

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600"
              >

                {profile.linkedin}

              </a>

            </div>

            <div>

              <span className="font-semibold">

                GitHub:

              </span>

              {" "}

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600"
              >

                {profile.github}

              </a>

            </div>

          </div>

        </div>

        {/* Resume */}

        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-3">

            Resume

          </h2>
          <ResumeUpload />

          {

            profile.resume ?

              (

                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="text-green-600 font-semibold"
                >

                  View Resume

                </a>

              )

              :

              (

                <p>

                  No resume uploaded

                </p>

              )

          }

        </div>

        {/* Edit Button */}

        <div className="mt-10">

  <EditProfileForm />

</div>

      </div>

    </div>

  );

}

export default ProfilePage;