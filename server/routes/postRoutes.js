import express from "express";
import uploadPost
from "../middleware/uploadPostMiddleware.js";

import {
  createPost,
  getPosts,
  likePost,
  addComment,
} from "../controllers/postController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  uploadPost.array(
    "images",
    5
  ),
  createPost
);

router.get(
"/",
protect,
getPosts
);

router.put(
"/like/:id",
protect,
likePost
);

router.post(
"/comment/:id",
protect,
addComment
);

export default router;