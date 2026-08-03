import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const Dot = ({ delay }) => (
  <motion.span
    className="h-2 w-2 rounded-full bg-cyan-400"
    animate={{
      y: [0, -6, 0],
      opacity: [0.3, 1, 0.3],
    }}
    transition={{
      duration: 0.8,
      repeat: Infinity,
      delay,
    }}
  />
);

const TypingLoader = () => {
  return (
    <div className="flex justify-start">
      <div className="flex max-w-md gap-4">
        {/* Avatar */}

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600">
          <Bot size={20} />
        </div>

        {/* Bubble */}

        <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <Dot delay={0} />
            <Dot delay={0.2} />
            <Dot delay={0.4} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingLoader;