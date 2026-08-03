import { motion } from "framer-motion";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  className,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white/80
        backdrop-blur-xl
        shadow-lg
        hover:shadow-2xl
        transition-all
        duration-300
        ${className}
      `}
    >
      {/* Gradient Glow */}

      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br ${color} transition duration-500`}
      />

      {/* Content */}

      <div className="relative z-10 p-8">

        <motion.div
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className={`
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-r
            ${color}
            text-white
            shadow-lg
          `}
        >
          <Icon size={30} />
        </motion.div>

        <h3 className="mt-6 text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-3 leading-7 text-slate-600">
          {description}
        </p>

        {/* Decorative */}

        <div
          className={`
  group
  relative
  overflow-hidden
  rounded-3xl
  border
  border-slate-200
  bg-white/80
  backdrop-blur-xl
  shadow-lg
  hover:shadow-2xl
  transition-all
  duration-300
  ${className}
`}
        />
      </div>
    </motion.div>
  );
}