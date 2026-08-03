import express from "express";

import {
createCourse,
getCourses
}
from "../controllers/courseController.js";

import {
protect
}
from "../middleware/authMiddleware.js";

const router =
express.Router();

router.get(
"/",
protect,
getCourses
);

router.post(
"/",
protect,
createCourse
);

export default router;