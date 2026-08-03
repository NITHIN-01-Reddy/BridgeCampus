import React, { useState } from "react";
import axios from "axios";
import CommentSection from "./CommentSection";

function PostCard({ post, fetchPosts }) {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userName = localStorage.getItem("name");

  const [loading, setLoading] = useState(false);

  const likePost = async () => {

    try {

      setLoading(true);

      await axios.put(

        `http://localhost:5000/api/posts/like/${post._id}`,

        {},

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      );

      fetchPosts();

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  const deletePost = async () => {

    try {

      await axios.delete(

        `http://localhost:5000/api/posts/${post._id}`,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      );

      fetchPosts();

    } catch (error) {

      console.log(error);

    }

  };

  const canDelete =
    role === "admin" ||
    userName === post.authorName;

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      {/* Header */}

      <div className="flex items-center gap-4">

        <img

          src={
            post.authorProfile ||
            "https://via.placeholder.com/50"
          }

          alt="profile"

          className="w-12 h-12 rounded-full object-cover"

        />

        <div>

          <h2 className="font-bold text-lg">

            {post.authorName}

          </h2>

          <p className="text-gray-500 text-sm">

            {post.authorRole}

          </p>

          <p className="text-xs text-gray-400">

            {new Date(post.createdAt).toLocaleString()}

          </p>

        </div>

      </div>

      {/* Text */}

      <p className="mt-5 text-gray-800">

        {post.text}

      </p>

      {/* Images */}

      {

        post.images &&
        post.images.length > 0 && (

          <div className="grid grid-cols-2 gap-3 mt-5">

            {

              post.images.map(

                (image, index) => (

                  <img

                    key={index}

                    src={image}

                    alt="Post"

                    className="rounded-lg w-full h-60 object-cover"

                  />

                )

              )

            }

          </div>

        )

      }

      {/* Actions */}

      <div className="flex gap-4 mt-6">

        <button

          onClick={likePost}

          disabled={loading}

          className="bg-blue-600 text-white px-5 py-2 rounded-lg"

        >

          👍 {post.likes.length}

        </button>

        {

          canDelete && (

            <button

              onClick={deletePost}

              className="bg-red-600 text-white px-5 py-2 rounded-lg"

            >

              Delete

            </button>

          )

        }

      </div>

      {/* Comments */}

      <CommentSection

        post={post}

        fetchPosts={fetchPosts}

      />

    </div>

  );

}

export default PostCard;