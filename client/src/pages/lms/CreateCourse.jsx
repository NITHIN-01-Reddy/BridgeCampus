import React from "react";
import CourseForm from "../../components/lms/CourseForm";

function CreateCourse() {

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-8">

          Create New Course

        </h1>

        <CourseForm />

      </div>

    </div>

  );

}

export default CreateCourse;