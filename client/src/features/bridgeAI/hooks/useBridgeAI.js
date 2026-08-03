import { useState } from "react";

import { sendMessageToAI } from "../services/bridgeAIService";

export const useBridgeAI = () => {
  const [mode, setMode] = useState("general");

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "👋 Hello! I'm **BridgeAI**.\n\nHow can I help you today?",
    },
  ]);

  const sendMessage = async (message) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const data = await sendMessageToAI({
        message,
        mode,
      });

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.response,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          role: "assistant",
          content:
            "❌ Something went wrong while contacting BridgeAI.",
        },
      ]);

      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        role: "assistant",
        content:
          "👋 Hello! I'm **BridgeAI**.\n\nHow can I help you today?",
      },
    ]);
  };

  return {
    mode,
    setMode,

    loading,

    messages,

    sendMessage,

    clearChat,
  };
};