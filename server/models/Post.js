import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    userName: {
      type: String,
      required: true,
    },

    userRole: {
      type: String,
      required: true,
    },

    userProfile: {
      type: String,
      default: "",
    },

    text: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    authorName: {
      type: String,
      required: true,
    },

    authorRole: {
      type: String,
      required: true,
    },

    authorProfile: {
      type: String,
      default: "",
    },

    text: {
      type: String,
      required: true,
    },

    images: [
      {
        type: String,
      },
    ],

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    comments: [commentSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Post", postSchema);