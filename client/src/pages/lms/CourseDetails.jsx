import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import { useParams } from "react-router-dom";

import VideoList from "../../components/lms/VideoList";
import PdfList from "../../components/lms/PdfList";

function CourseDetails() {

  const { id } = useParams();

  const token =
    localStorage.getItem("token");

  const [course, setCourse] =
    useState(null);

  useEffect(() => {

    fetchCourse();

  }, []);

  const fetchCourse = async () => {

    try {

      const res = await axios.get(

        `http://localhost:5000/api/lms/courses/${id}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      setCourse(res.data);

    }

    catch (error) {

      console.log(error);

    }

  };

  if (!course)
    return (
      <div className="p-10">

        Loading...

      </div>
    );

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow">

        <img
          src={
            course.thumbnail ||
            "https://placehold.co/900x300"
          }
          alt={course.title}
          className="w-full h-72 object-cover"
        />

        <div className="p-8">

          <h1 className="text-4xl font-bold">

            {course.title}

          </h1>

          <p className="mt-4 text-gray-600">

            {course.description}

          </p>

          <div className="mt-8">

            <VideoList
              videos={course.videos}
            />

          </div>

          <div className="mt-10">

            <PdfList
              pdfs={course.pdfs}
            />

          </div>

        </div>

      </div>

    </div>

  );

}

export default CourseDetails;