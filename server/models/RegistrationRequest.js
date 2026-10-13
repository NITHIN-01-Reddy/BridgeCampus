import mongoose from "mongoose";

/*
  A sign-up that is waiting for admin approval.
  It lives in its own collection so the existing User collection and the
  login flow are not affected. When the admin approves, a real User is
  created from this record and the request is removed.
*/
const registrationRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // Already hashed with bcrypt when the request is submitted
    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "teacher", "mentor", "alumni"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "RegistrationRequest",
  registrationRequestSchema
);
