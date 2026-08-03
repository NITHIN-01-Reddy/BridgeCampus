import { motion } from "framer-motion";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Adobe",
  "Oracle",
  "Infosys",
  "TCS",
  "Accenture",
  "Flipkart",
  "Wipro",
  "IBM",
  "Intel",
];

export default function TrustedBy() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-100/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="inline-block rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold uppercase tracking-[4px] text-sky-700">
            Trusted By
          </p>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Students From Top Universities
            <br />
            Get Hired At
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            BridgeCampus helps students connect with mentors, alumni, recruiters,
            and industry experts from leading technology companies.
          </p>
        </motion.div>

        {/* Company Marquee */}
        <div className="relative mt-16 overflow-hidden">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 z-10 h-full w-28 bg-gradient-to-r from-slate-50 to-transparent" />

          {/* Right Fade */}
          <div className="absolute right-0 top-0 z-10 h-full w-28 bg-gradient-to-l from-slate-50 to-transparent" />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex w-max gap-6"
          >
            {[...companies, ...companies].map((company, index) => (
              <LogoCard key={index} name={company} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LogoCard({ name }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.05,
      }}
      transition={{ duration: 0.2 }}
      className="
        group
        flex
        min-w-[190px]
        items-center
        justify-center
        gap-3
        rounded-2xl
        border
        border-slate-200
        bg-white/80
        px-8
        py-5
        shadow-lg
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-sky-300
        hover:shadow-xl
      "
    >
      <div className="h-3 w-3 rounded-full bg-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.5)]" />

      <span className="font-semibold text-slate-700 transition-colors group-hover:text-sky-700">
        {name}
      </span>
    </motion.div>
  );
}