import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: [
        "student",
        "teacher",
        "mentor",
        "alumni",
        "admin",
      ],
      required: true,
    },
    savedJobs: [
{
  type: mongoose.Schema.Types.ObjectId,
  ref: "Job",
}
],

    isEnrolled: {
      type: Boolean,
      default: false,
    },

    enrolledCourse: {
      type: String,
      default: "",
    },
    bio: {
  type: String,
  default: "",
},

skills: {
  type: String,
  default: "",
},
interests: {
  type: String,
  default: "",
},

linkedin: {
  type: String,
  default: "",
},

github: {
  type: String,
  default: "",
},

experience: {
  type: String,
  default: "",
},

resume: {
  type: String,
  default: "",
},

profileImage: {
  type: String,
  default: "",
},
  },
  {
    timestamps: true,
  },
  
);

export default mongoose.model("User", userSchema);