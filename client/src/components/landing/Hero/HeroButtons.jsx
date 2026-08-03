import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-5 mt-10">

      <motion.div
        whileHover={{
          scale: 1.05,
          y: -4,
        }}
      >
        <Link
          to="/login"
          className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-xl"
        >
          Get Started
        </Link>
      </motion.div>

      <motion.div
        whileHover={{
          scale: 1.05,
          y: -4,
        }}
      >
        <Link
          to="/login"
          className="px-8 py-4 rounded-xl border border-gray-300 bg-white hover:bg-gray-100 font-semibold"
        >
          Explore Platform
        </Link>
      </motion.div>

    </div>
  );
}

export default HeroButtons;