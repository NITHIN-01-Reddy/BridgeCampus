import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

import MarkdownMessage from "./MarkdownMessage";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <motion.div
      layout
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-4xl gap-4 ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
            isUser
              ? "bg-gradient-to-r from-cyan-500 to-blue-600"
              : "bg-gradient-to-r from-violet-600 to-fuchsia-600"
          }`}
        >
          {isUser ? (
            <User size={20} />
          ) : (
            <Bot size={20} />
          )}
        </div>

        {/* Bubble */}

        <div
          className={`rounded-2xl border p-5 ${
            isUser
              ? "border-cyan-500/20 bg-cyan-500/10"
              : "border-white/10 bg-white/5 backdrop-blur-xl"
          }`}
        >
          <MarkdownMessage
            content={message.content}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;