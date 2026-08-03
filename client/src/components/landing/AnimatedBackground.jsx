import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Main Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50" />

      {/* Top Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#60a5fa25,transparent_55%)]" />

      {/* Blue Blob */}

      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 w-[420px] h-[420px] rounded-full bg-blue-400/20 blur-[120px]"
      />

      {/* Purple Blob */}

      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 80, 0],
          scale: [1.1, 0.95, 1.1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 w-[450px] h-[450px] rounded-full bg-violet-400/15 blur-[130px]"
      />

      {/* Cyan Blob */}

      <motion.div
        animate={{
          y: [0, 80, 0],
          x: [0, 60, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/3 w-[350px] h-[350px] rounded-full bg-cyan-300/20 blur-[120px]"
      />

      {/* Floating Glow */}

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-sky-300/20 blur-[90px]"
      />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(15,23,42,.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15,23,42,.12) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Noise Texture */}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(15,23,42,.4) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Bottom Fade */}

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-50 to-transparent" />
    </div>
  );
}