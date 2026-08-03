import { useState } from "react";
import { motion } from "framer-motion";
import { SendHorizontal } from "lucide-react";

const ChatInput = ({ onSend, loading }) => {
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return;

    onSend(message);

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      sendMessage();
    }
  };

  return (
    <div className="border-t border-white/10 bg-slate-950/80 px-6 py-5 backdrop-blur-xl">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-end gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
          <textarea
            rows={1}
            value={message}
            disabled={loading}
            placeholder="Ask BridgeAI anything..."
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            className="max-h-40 min-h-[48px] flex-1 resize-none bg-transparent px-3 py-2 text-white outline-none placeholder:text-slate-500"
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            onClick={sendMessage}
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 p-3 text-white shadow-lg transition hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SendHorizontal size={20} />
          </motion.button>
        </div>

        <p className="mt-3 text-center text-xs text-slate-500">
          BridgeAI may make mistakes. Always verify important information.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;