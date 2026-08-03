import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    senderName: {
      type: String,
      default: "",
    },

    senderRole: {
      type: String,
      default: "",
    },

    type: {
      type: String,
      enum: [
        "LIKE",
        "COMMENT",
        "MESSAGE",
        "WEBINAR",
        "JOB",
        "MENTOR"
      ],
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    link: {
      type: String,
      default: "",
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Notification",
  notificationSchema
);