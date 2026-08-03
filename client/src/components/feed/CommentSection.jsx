import React, { useState } from "react";
import axios from "axios";

function CommentSection({ post, fetchPosts }) {
  const [comment, setComment] = useState("");

  const token = localStorage.getItem("token");

  const addComment = async () => {
    if (!comment.trim()) return;

    try {
      await axios.post(
        `http://localhost:5000/api/posts/comment/${post._id}`,
        {
          text: comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComment("");

      fetchPosts();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mt-6">

      {/* Existing Comments */}

      <div className="space-y-3 mb-4">

        {post.comments &&
          post.comments.map((item, index) => (

            <div
              key={index}
              className="flex items-start gap-3 bg-gray-100 rounded-lg p-3"
            >

              <img
                src={
                  item.userProfile ||
                  "https://via.placeholder.com/40"
                }
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />

              <div className="flex-1">

                <div className="flex items-center gap-2">

                  <h4 className="font-semibold">

                    {item.userName}

                  </h4>

                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">

                    {item.userRole}

                  </span>

                </div>

                <p className="text-gray-700 mt-1">

                  {item.text}

                </p>

                {item.createdAt && (

                  <p className="text-xs text-gray-400 mt-1">

                    {new Date(
                      item.createdAt
                    ).toLocaleString()}

                  </p>

                )}

              </div>

            </div>

          ))}

      </div>

      {/* Add Comment */}

      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          className="flex-1 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={addComment}
          className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-lg"
        >
          Comment
        </button>

      </div>

    </div>
  );
}

export default CommentSection;