import { motion } from "framer-motion";

export default function DashboardCard({
  title,
  children,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        transition: { duration: 0.2 },
      }}
      className={`
        rounded-3xl
        border
        border-slate-200
        bg-white/80
        backdrop-blur-xl
        shadow-lg
        p-6
        ${className}
      `}
    >
      {title && (
        <h3 className="text-lg font-semibold text-slate-900 mb-5">
          {title}
        </h3>
      )}

      {children}
    </motion.div>
  );
}