// server/controllers/bridgeAIController.js

import { generateAIResponse } from "../services/geminiService.js";

export const chatWithBridgeAI = async (req, res) => {
  try {
    const { message, mode = "general" } = req.body;

    // Validate input
    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }

    // Generate AI response
    const aiResponse = await generateAIResponse({
      message,
      mode,
    });

    return res.status(200).json({
      success: true,
      mode,
      response: aiResponse,
    });
  } catch (error) {
    console.error("BridgeAI Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong.",
    });
  }
};