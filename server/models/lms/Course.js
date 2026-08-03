import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      default: "General",
    },

    thumbnail: {
      type: String,
      default: "",
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    teacherName: {
      type: String,
      required: true,
    },

    teacherRole: {
      type: String,
      enum: ["teacher", "mentor", "admin"],
      required: true,
    },

    videos: [
      {
        title: {
          type: String,
          required: true,
        },

        url: {
          type: String,
          required: true,
        },
      },
    ],

    pdfs: [
      {
        title: {
          type: String,
          required: true,
        },

        url: {
          type: String,
          required: true,
        },
      },
    ],

    resources: [
      {
        title: String,
        url: String,
      },
    ],

    isPublished: {
      type: Boolean,
      default: false,
    },

    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent OverwriteModelError during development
const Course =
  mongoose.models.LmsCourse ||
  mongoose.model("LmsCourse", courseSchema);


export default Course;