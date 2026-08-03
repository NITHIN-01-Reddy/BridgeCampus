import React, { useState } from "react";
import axios from "axios";

function CourseForm() {

  const token =
    localStorage.getItem("token");

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [thumbnail, setThumbnail] =
    useState("");

  const [videos, setVideos] =
    useState([
      {
        title: "",
        url: "",
      },
    ]);

  const [pdfs, setPdfs] =
    useState([
      {
        title: "",
        url: "",
      },
    ]);

  const addVideo = () => {

    setVideos([
      ...videos,
      {
        title: "",
        url: "",
      },
    ]);

  };

  const addPdf = () => {

    setPdfs([
      ...pdfs,
      {
        title: "",
        url: "",
      },
    ]);

  };

  const updateVideo = (
    index,
    field,
    value
  ) => {

    const temp = [...videos];

    temp[index][field] = value;

    setVideos(temp);

  };

  const updatePdf = (
    index,
    field,
    value
  ) => {

    const temp = [...pdfs];

    temp[index][field] = value;

    setPdfs(temp);

  };

  const submitCourse = async () => {

    try {

      await axios.post(

        "http://localhost:5000/api/lms/courses",

        {
          title,
          description,
          category,
          thumbnail,
          videos,
          pdfs,
        },

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      alert("Course Created Successfully");

      window.location.reload();

    } catch (error) {

      console.log(error);

      alert("Failed");

    }

  };

  return (

    <div className="space-y-6">

      <input
        className="w-full border rounded-lg p-3"
        placeholder="Course Title"
        value={title}
        onChange={(e)=>
          setTitle(e.target.value)
        }
      />

      <textarea
        rows={5}
        className="w-full border rounded-lg p-3"
        placeholder="Description"
        value={description}
        onChange={(e)=>
          setDescription(e.target.value)
        }
      />

      <input
        className="w-full border rounded-lg p-3"
        placeholder="Category"
        value={category}
        onChange={(e)=>
          setCategory(e.target.value)
        }
      />

      <input
        className="w-full border rounded-lg p-3"
        placeholder="Thumbnail URL"
        value={thumbnail}
        onChange={(e)=>
          setThumbnail(e.target.value)
        }
      />

      <div>

        <h2 className="text-xl font-semibold mb-4">

          Videos

        </h2>

        {

          videos.map((video, index)=>(

            <div
              key={index}
              className="grid grid-cols-2 gap-4 mb-4"
            >

              <input
                className="border rounded-lg p-3"
                placeholder="Video Title"
                value={video.title}
                onChange={(e)=>
                  updateVideo(
                    index,
                    "title",
                    e.target.value
                  )
                }
              />

              <input
                className="border rounded-lg p-3"
                placeholder="Video URL"
                value={video.url}
                onChange={(e)=>
                  updateVideo(
                    index,
                    "url",
                    e.target.value
                  )
                }
              />

            </div>

          ))

        }

        <button
          onClick={addVideo}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >

          + Add Video

        </button>

      </div>

      <div>

        <h2 className="text-xl font-semibold mb-4">

          PDFs

        </h2>

        {

          pdfs.map((pdf,index)=>(

            <div
              key={index}
              className="grid grid-cols-2 gap-4 mb-4"
            >

              <input
                className="border rounded-lg p-3"
                placeholder="PDF Title"
                value={pdf.title}
                onChange={(e)=>
                  updatePdf(
                    index,
                    "title",
                    e.target.value
                  )
                }
              />

              <input
                className="border rounded-lg p-3"
                placeholder="PDF URL"
                value={pdf.url}
                onChange={(e)=>
                  updatePdf(
                    index,
                    "url",
                    e.target.value
                  )
                }
              />

            </div>

          ))

        }

        <button
          onClick={addPdf}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >

          + Add PDF

        </button>

      </div>

      <button
        onClick={submitCourse}
        className="bg-indigo-700 text-white px-8 py-3 rounded-lg"
      >

        Create Course

      </button>

    </div>

  );

}

export default CourseForm;