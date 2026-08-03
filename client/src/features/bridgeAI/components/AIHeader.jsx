import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const AI_MODES = [
  {
    value: "general",
    label: "General",
  },
  {
    value: "coding",
    label: "Coding",
  },
  {
    value: "career",
    label: "Career",
  },
  {
    value: "resume",
    label: "Resume",
  },
  {
    value: "interview",
    label: "Interview",
  },
];

const AIHeader = ({ mode, setMode }) => {
  return (
    <motion.header
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg">
            <Sparkles className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              BridgeAI
            </h1>

            <p className="text-sm text-slate-400">
              AI Campus Assistant
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Status */}
          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 md:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm text-emerald-300">
              Online
            </span>
          </div>

          {/* Mode Selector */}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="rounded-xl border border-white/10 bg-slate-900 px-4 py-2 text-sm text-white outline-none transition focus:border-cyan-500"
          >
            {AI_MODES.map((item) => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.header>
  );
};

export default AIHeader;