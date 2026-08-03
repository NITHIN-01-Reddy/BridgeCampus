import express from "express";

import {
saveJob,
getSavedJobs
}
from
"../controllers/savedJobController.js";

import {
protect
}
from
"../middleware/authMiddleware.js";

const router =
express.Router();

router.post(
"/:jobId",
protect,
saveJob
);

router.get(
"/",
protect,
getSavedJobs
);

export default router;