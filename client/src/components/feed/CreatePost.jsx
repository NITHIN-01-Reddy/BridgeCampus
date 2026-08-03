import React, { useState } from "react";
import axios from "axios";

function CreatePost({ fetchPosts }) {

  const [text, setText] = useState("");
  const [images, setImages] = useState([]);

  const token = localStorage.getItem("token");

  const submitPost = async () => {

    if (!text.trim() && images.length === 0) {
      alert("Please write something or select an image.");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("text", text);

      for (let i = 0; i < images.length; i++) {
        formData.append("images", images[i]);
      }

      await axios.post(
        "http://localhost:5000/api/posts",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setText("");
      setImages([]);

      fetchPosts();

    } catch (error) {
      console.log(error);
    }

  };

  return (

    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

      <h2 className="text-2xl font-bold mb-4">

        Create Post

      </h2>

      <textarea

        rows="4"

        value={text}

        onChange={(e)=>setText(e.target.value)}

        placeholder="What's on your mind?"

        className="w-full border rounded-xl p-4 resize-none"

      />

      <div className="mt-4">

        <input

          type="file"

          multiple

          accept="image/*"

          onChange={(e)=>setImages(e.target.files)}

        />

      </div>

      {/* Image Preview */}

      {

        images.length > 0 && (

          <div className="grid grid-cols-3 gap-3 mt-5">

            {

              Array.from(images).map((image,index)=>(

                <img

                  key={index}

                  src={URL.createObjectURL(image)}

                  alt="preview"

                  className="rounded-lg h-40 w-full object-cover"

                />

              ))

            }

          </div>

        )

      }

      <button

        onClick={submitPost}

        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"

      >

        🚀 Post

      </button>

    </div>

  );

}

export default CreatePost;