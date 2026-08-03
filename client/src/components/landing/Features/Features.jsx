import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import { features } from "./featuresData";

export default function Features() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >

          <span className="rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700">

            PLATFORM FEATURES

          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">

            Everything You Need
            <br />
            To Build Your Career

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">

            One platform connecting students, mentors,
            recruiters, alumni, teachers and AI tools.

          </p>

        </motion.div>

        {/* Bento Grid */}

        <div className="mt-20 grid gap-6 lg:grid-cols-3 auto-rows-[260px]">

          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              {...feature}
              className={
                feature.size === "large"
                  ? "lg:col-span-2"
                  : ""
              }
            />
          ))}

        </div>

      </div>
    </section>
  );
}