import React, { useState } from "react";
import axios from "axios";

import FeedHeader from "./FeedHeader";
import FeedImages from "./FeedImages";
import FeedActions from "./FeedActions";
import CommentSection from "./CommentSection";

function FeedCard({ post, fetchPosts }) {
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
    if (!window.confirm("Delete this post?")) return;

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
    <div className="bg-white rounded-2xl shadow-md p-6 mb-6">

      {/* Header */}

      <FeedHeader post={post} />

      {/* Post Text */}

      <div className="mt-5">
        <p className="text-gray-800 whitespace-pre-line text-lg">
          {post.text}
        </p>
      </div>

      {/* Images */}

      <FeedImages images={post.images} />

      {/* Like & Comment Counts */}

      <FeedActions
        likes={post.likes}
        comments={post.comments}
        likePost={likePost}
      />

      {/* Delete */}

      {canDelete && (
        <div className="mt-4">
          <button
            onClick={deletePost}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
          >
            🗑 Delete Post
          </button>
        </div>
      )}

      {/* Comments */}

      <div className="mt-6">
        <CommentSection
          post={post}
          fetchPosts={fetchPosts}
        />
      </div>

    </div>
  );
}

export default FeedCard;