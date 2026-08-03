import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    logo: {
      type: String,
      default: "",
    },

    industry: {
      type: String,
      required: true,
    },

    website: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      required: true,
    },

    hrEmail: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    createdByName: {
      type: String,
      required: true,
    },

    createdByRole: {
      type: String,
      enum: ["mentor", "teacher", "admin"],
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Company =
  mongoose.models.Company ||
  mongoose.model("Company", companySchema);

export default Company;