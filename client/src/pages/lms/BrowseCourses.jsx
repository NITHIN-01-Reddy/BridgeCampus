import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import CourseCard from "../../components/lms/StudentCourseCard";

function BrowseCourses() {

  const token =
    localStorage.getItem("token");

  const [courses, setCourses] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchCourses();

  }, []);

  const fetchCourses = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/lms/courses",

        {
          headers:{
            Authorization:
            `Bearer ${token}`
          }
        }

      );

      setCourses(res.data);

    }

    catch(error){

      console.log(error);

    }

    finally{

      setLoading(false);

    }

  };

  if(loading){

    return(

      <div className="p-10">

        Loading...

      </div>

    );

  }

  return(

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-8">

        Available Courses

      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {

          courses.map((course)=>(

            <CourseCard

              key={course._id}

              course={course}

            />

          ))

        }

      </div>

    </div>

  );

}

export default BrowseCourses;