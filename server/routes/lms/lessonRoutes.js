import express from "express";

import {
  createLesson,
  getLessons,
  updateLesson,
  deleteLesson,
} from "../../controllers/lms/lessonController.js";

import {
  protect,
} from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  createLesson
);

router.get(
  "/course/:courseId",
  protect,
  getLessons
);

router.put(
  "/:id",
  protect,
  updateLesson
);

router.delete(
  "/:id",
  protect,
  deleteLesson
);

export default router;