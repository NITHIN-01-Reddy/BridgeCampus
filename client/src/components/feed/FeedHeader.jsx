import React from "react";

function FeedHeader({ post }) {

  return (

    <div className="flex items-center gap-4">

      <img

        src={
          post.authorProfile ||
          "https://via.placeholder.com/60"
        }

        alt="Profile"

        className="
        w-14
        h-14
        rounded-full
        object-cover
        border
        "

      />

      <div>

        <h2 className="font-bold text-lg">

          {post.authorName}

        </h2>

        <span
          className="
          inline-block
          bg-blue-100
          text-blue-700
          text-xs
          px-2
          py-1
          rounded-full
          "
        >

          {post.authorRole}

        </span>

        <p className="text-gray-400 text-xs mt-1">

          {

            new Date(
              post.createdAt
            ).toLocaleString()

          }

        </p>

      </div>

    </div>

  );

}

export default FeedHeader;