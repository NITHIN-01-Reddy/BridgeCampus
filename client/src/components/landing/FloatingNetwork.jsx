import { motion } from "framer-motion";

const nodes = [
  {
    title: "Student",
    color: "bg-blue-500",
    x: 180,
    y: 250,
  },

  {
    title: "Teacher",
    color: "bg-green-500",
    x: 50,
    y: 120,
  },

  {
    title: "Mentor",
    color: "bg-purple-500",
    x: 320,
    y: 80,
  },

  {
    title: "Alumni",
    color: "bg-orange-500",
    x: 90,
    y: 400,
  },

  {
    title: "Company",
    color: "bg-red-500",
    x: 330,
    y: 370,
  },
];

function FloatingNetwork() {
  return (
    <div className="relative w-[450px] h-[500px] mx-auto">

      {/* Connecting Lines */}

      <svg
        className="absolute inset-0 w-full h-full"
      >
        <line
          x1="180"
          y1="250"
          x2="50"
          y2="120"
          stroke="#CBD5E1"
          strokeWidth="2"
        />

        <line
          x1="180"
          y1="250"
          x2="320"
          y2="80"
          stroke="#CBD5E1"
          strokeWidth="2"
        />

        <line
          x1="180"
          y1="250"
          x2="90"
          y2="400"
          stroke="#CBD5E1"
          strokeWidth="2"
        />

        <line
          x1="180"
          y1="250"
          x2="330"
          y2="370"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
      </svg>

      {nodes.map((node, index) => (

        <motion.div
          key={index}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 3 + index,
            repeat: Infinity,
          }}
          whileHover={{
            scale: 1.15,
          }}
          className="absolute"
          style={{
            left: node.x,
            top: node.y,
          }}
        >

          <div
            className={`${node.color}
            w-20
            h-20
            rounded-full
            flex
            items-center
            justify-center
            text-white
            font-bold
            shadow-2xl`}
          >
            {node.title}
          </div>

        </motion.div>

      ))}

      {/* Center Logo */}

      <motion.div
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute left-[165px] top-[220px]
        w-28
        h-28
        rounded-full
        bg-white
        shadow-2xl
        border-4
        border-blue-600
        flex
        items-center
        justify-center"
      >

        <span className="text-blue-700 font-bold text-xl">
          BC
        </span>

      </motion.div>

    </div>
  );
}

export default FloatingNetwork;