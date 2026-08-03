// server/services/geminiService.js

import { ai, GEMINI_MODEL } from "../config/gemini.js";
import { getSystemPrompt } from "../prompts/systemPrompts.js";

export const generateAIResponse = async ({
  message,
  mode = "general",
}) => {
  try {
    if (!message || !message.trim()) {
      throw new Error("Message is required.");
    }

    const systemPrompt = getSystemPrompt(mode);

    const prompt = `
${systemPrompt}

---------------------------------------

Student Question:

${message}

---------------------------------------

Provide a helpful response using Markdown formatting.
`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    return text.trim();
  } catch (error) {
    console.error("BridgeAI Service Error:", error);

    throw new Error(
      error?.message || "Unable to generate AI response."
    );
  }
};