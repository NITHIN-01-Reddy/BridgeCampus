// server/routes/bridgeAIRoutes.js

import express from "express";
import { chatWithBridgeAI } from "../controllers/bridgeAIController.js";

// Import your auth middleware if you already have one
// Example:
// import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| BridgeAI Chat
|--------------------------------------------------------------------------
| POST /api/v1/bridge-ai/chat
|
| Body:
| {
|   "message": "Explain JWT",
|   "mode": "coding"
| }
|
*/

// If you already have JWT authentication,
// uncomment the protect middleware:
//
// router.post("/chat", protect, chatWithBridgeAI);

router.post("/chat", chatWithBridgeAI);

export default router;