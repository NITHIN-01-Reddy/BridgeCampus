import express from "express";

import {
recommendMentors
}
from "../controllers/recommendationController.js";

import {
protect
}
from "../middleware/authMiddleware.js";

import {
  recommendAlumni
}
from "../controllers/recommendationController.js";
import {
recommendJobs
}
from "../controllers/recommendationController.js";
import {
recommendCourses
}
from "../controllers/recommendationController.js";

const router =
express.Router();

router.get(
"/mentors",
protect,
recommendMentors
);

router.get(
  "/alumni",
  protect,
  recommendAlumni
);
router.get(
"/jobs",
protect,
recommendJobs
);
router.get(
"/courses",
protect,
recommendCourses
);

export default router;