import express from "express";

import {
  createWebinar,
  getWebinars,
} from "../controllers/webinarController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createWebinar);

router.get("/", protect, getWebinars);

export default router;