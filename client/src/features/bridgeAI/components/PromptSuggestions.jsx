import { motion } from "framer-motion";
import {
  Code2,
  FileText,
  Briefcase,
  GraduationCap,
  Rocket,
  Brain,
} from "lucide-react";

const suggestions = [
  {
    icon: Code2,
    title: "Coding Help",
    prompt:
      "Explain JWT Authentication in Node.js with an example.",
  },
  {
    icon: FileText,
    title: "Resume Review",
    prompt:
      "Help me improve my software engineer resume.",
  },
  {
    icon: Briefcase,
    title: "Career Guidance",
    prompt:
      "Create a roadmap to become a Backend Engineer.",
  },
  {
    icon: GraduationCap,
    title: "Learning Roadmap",
    prompt:
      "Create a 30-day React learning roadmap.",
  },
  {
    icon: Rocket,
    title: "Project Ideas",
    prompt:
      "Suggest 5 full-stack projects for my portfolio.",
  },
  {
    icon: Brain,
    title: "Interview Prep",
    prompt:
      "Ask me JavaScript interview questions.",
  },
];

const PromptSuggestions = ({ onSelect }) => {
  return (
    <div className="mb-8">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-8 text-center"
      >
        <h2 className="text-4xl font-bold text-white">
          👋 Welcome to BridgeAI
        </h2>

        <p className="mt-3 text-slate-400">
          Your AI Campus Assistant for learning,
          coding, placements and career growth.
        </p>
      </motion.div>

      {/* Suggestion Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {suggestions.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.button
              key={index}
              whileHover={{
                scale: 1.03,
                y: -5,
              }}
              whileTap={{
                scale: 0.97,
              }}
              onClick={() => onSelect(item.prompt)}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-6
                text-left
                backdrop-blur-xl
                transition-all
                hover:border-cyan-500/50
                hover:bg-cyan-500/10
              "
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600">
                <Icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="mb-2 text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="text-sm leading-6 text-slate-400">
                {item.prompt}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default PromptSuggestions;