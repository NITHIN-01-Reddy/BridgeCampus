import { motion } from "framer-motion";

import AIHeader from "../components/AIHeader";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import PromptSuggestions from "../components/PromptSuggestions";

import { useBridgeAI } from "../hooks/useBridgeAI";

const BridgeAI = () => {
  const {
    mode,
    setMode,
    loading,
    messages,
    sendMessage,
  } = useBridgeAI();

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <div className="flex flex-1 flex-col">
        <AIHeader
          mode={mode}
          setMode={setMode}
        />

        <motion.div
          className="flex-1 overflow-y-auto px-6 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {messages.length === 1 && (
            <PromptSuggestions
              onSelect={sendMessage}
            />
          )}

          <ChatWindow
            messages={messages}
            loading={loading}
          />
        </motion.div>

        <ChatInput
          loading={loading}
          onSend={sendMessage}
        />
      </div>
    </div>
  );
};

export default BridgeAI;