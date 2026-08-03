import { motion } from "framer-motion";

const stats = [

  {
    number: "20K+",
    title: "Students",
  },

  {
    number: "500+",
    title: "Mentors",
  },

  {
    number: "150+",
    title: "Companies",
  },

  {
    number: "300+",
    title: "Courses",
  },

];

function HeroStats() {

  return (

    <div className="grid grid-cols-2 gap-8 mt-14">

      {

        stats.map((item) => (

          <motion.div

            key={item.title}

            whileHover={{
              y: -6,
            }}

            className="bg-white rounded-2xl shadow-xl p-6"

          >

            <h2 className="text-3xl font-bold text-blue-600">

              {item.number}

            </h2>

            <p className="text-gray-500 mt-2">

              {item.title}

            </p>

          </motion.div>

        ))

      }

    </div>

  );

}

export default HeroStats;