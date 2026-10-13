import express from "express";

import {
  submitRegistration,
  getRegistrationRequests,
  approveRegistration,
  rejectRegistration,
} from "../controllers/registrationController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: the Register popup on the login page
router.post("/", submitRegistration);

// Admin only
router.get("/", protect, adminOnly, getRegistrationRequests);
router.put("/:id/approve", protect, adminOnly, approveRegistration);
router.put("/:id/reject", protect, adminOnly, rejectRegistration);

export default router;
