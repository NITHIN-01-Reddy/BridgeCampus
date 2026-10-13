import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import RegistrationRequest from "../models/RegistrationRequest.js";

const ALLOWED_ROLES = ["student", "teacher", "mentor", "alumni"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeRegex = (text) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Case-insensitive exact match, so "A@x.com" and "a@x.com" count as the same person
const sameEmail = (email) =>
  new RegExp(`^${escapeRegex(email)}$`, "i");

/*
====================================================
PUBLIC
Someone fills the Register popup on the login page
====================================================
*/
export const submitRegistration = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim();
    const password = String(req.body.password || "");
    const role = String(req.body.role || "");

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "Please fill in all the fields",
      });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // "admin" is deliberately not allowed here
    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({
        message: "Please choose a valid role",
      });
    }

    if (await User.findOne({ email: sameEmail(email) })) {
      return res.status(400).json({
        message: "An account with this email already exists",
      });
    }

    if (await RegistrationRequest.findOne({ email: sameEmail(email) })) {
      return res.status(400).json({
        message:
          "A request for this email is already waiting for admin approval",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await RegistrationRequest.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      message: "Registration submitted. Waiting for admin approval.",
    });
  } catch (error) {
    // Two people submitting the same email at the same moment
    if (error.code === 11000) {
      return res.status(400).json({
        message:
          "A request for this email is already waiting for admin approval",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

/*
====================================================
ADMIN
List everyone who is waiting
====================================================
*/
export const getRegistrationRequests = async (req, res) => {
  try {
    const requests = await RegistrationRequest.find()
      .sort({ createdAt: -1 })
      .select("-password");

    res.json(requests);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
====================================================
ADMIN
Approve: create the real user, then remove the request
====================================================
*/
export const approveRegistration = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    const request = await RegistrationRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found. It may already have been handled.",
      });
    }

    const existing = await User.findOne({
      email: sameEmail(request.email),
    });

    if (existing) {
      await request.deleteOne();

      return res.status(400).json({
        message:
          "A user with this email already exists. The request was removed.",
      });
    }

    const user = await User.create({
      name: request.name,
      email: request.email,
      password: request.password, // already hashed
      role: request.role,
    });

    await request.deleteOne();

    res.json({
      message: "User approved. They can now log in.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
====================================================
ADMIN
Reject: just remove the request
====================================================
*/
export const rejectRegistration = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    const request = await RegistrationRequest.findByIdAndDelete(
      req.params.id
    );

    if (!request) {
      return res.status(404).json({
        message: "Request not found. It may already have been handled.",
      });
    }

    res.json({
      message: "Request rejected.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
