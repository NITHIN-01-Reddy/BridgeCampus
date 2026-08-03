import express from "express";
import {
  registerUser,
  loginUser,
  enrollCourse,
} from "../controllers/authController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", loginUser);

router.post(
  "/register",
  protect,
  adminOnly,
  registerUser
);
router.put(
  "/enroll",
  protect,
  enrollCourse
);

export default router;