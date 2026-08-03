import { motion } from "framer-motion";

import Typewriter from "./Typewriter";

import HeroButtons from "./HeroButtons";

import HeroStats from "./HeroStats";

function HeroLeft() {

  return (

    <motion.div

      initial={{
        opacity: 0,
        x: -60,
      }}

      animate={{
        opacity: 1,
        x: 0,
      }}

      transition={{
        duration: 0.8,
      }}

    >

      <p className="uppercase tracking-widest text-blue-600 font-semibold">

        AI Powered Campus Collaboration Platform

      </p>

      <h1 className="text-6xl font-extrabold mt-6 leading-tight">

        Connecting

        <br />

        <Typewriter />

      </h1>

      <p className="mt-8 text-lg text-gray-600 leading-8">

        BridgeCampus is an AI-powered ecosystem that connects

        Students,

        Teachers,

        Mentors,

        Alumni,

        and Recruiters

        on one collaborative platform for learning,

        networking,

        mentoring,

        and placements.

      </p>

      <HeroButtons />

      <HeroStats />

    </motion.div>

  );

}

export default HeroLeft;