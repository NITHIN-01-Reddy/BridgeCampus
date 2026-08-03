import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

import MessageBubble from "./MessageBubble";
import TypingLoader from "./TypingLoader";

const ChatWindow = ({ messages, loading }) => {
  const bottomRef = useRef(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      {messages.map((message) => (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <MessageBubble message={message} />
        </motion.div>
      ))}

      {loading && <TypingLoader />}

      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;