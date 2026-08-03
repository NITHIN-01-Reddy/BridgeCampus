import express from "express";

import {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} from "../../controllers/placement/companyController.js";

import { protect, mentorOrAdmin, } from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  mentorOrAdmin,
  createCompany
);

router.get("/", protect, getCompanies);

router.get("/:id", protect, getCompanyById);

router.put(
  "/:id",
  protect,
  mentorOrAdmin,
  updateCompany
);

router.delete(
  "/:id",
  protect,
  mentorOrAdmin,
  deleteCompany
);

export default router;