import express from "express";

import {
  createCourse,
  getPublishedCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  publishCourse,
} from "../../controllers/lms/courseController.js";

import { protect } from "../../middleware/authMiddleware.js";

const router = express.Router();

/*
====================================================
Teacher / Mentor
Create Course
====================================================
*/

router.post(
  "/",
  protect,
  createCourse
);

/*
====================================================
Student
Browse Published Courses
====================================================
*/

router.get(
  "/",
  protect,
  getPublishedCourses
);

/*
====================================================
Teacher / Mentor
My Courses
====================================================
*/

router.get(
  "/my-courses",
  protect,
  getMyCourses
);

/*
====================================================
Single Course
====================================================
*/

router.get(
  "/:id",
  protect,
  getCourseById
);

/*
====================================================
Update Course
====================================================
*/

router.put(
  "/:id",
  protect,
  updateCourse
);

/*
====================================================
Delete Course
====================================================
*/

router.delete(
  "/:id",
  protect,
  deleteCourse
);

/*
====================================================
Publish / Unpublish
====================================================
*/

router.patch(
  "/:id/publish",
  protect,
  publishCourse
);

export default router;