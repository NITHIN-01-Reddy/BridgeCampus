import React from "react";

function FeedActions({

  likes,

  comments,

  likePost,

}) {

  return (

    <div className="mt-6">

      <div
        className="
        flex
        justify-between
        text-gray-500
        mb-4
        "
      >

        <span>

            ❤️ {likes.length}

        </span>

        <span>

            💬 {comments.length}

        </span>

      </div>

      <button

        onClick={likePost}

        className="
        w-full
        bg-blue-600
        text-white
        py-2
        rounded-lg
        "

      >

        👍 Like

      </button>

    </div>

  );

}

export default FeedActions;