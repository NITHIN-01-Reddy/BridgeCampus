import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import DashboardCard from "./DashboardCard";
import AIRecommendation from "./widgets/AIRecommendation";
import ResumeScore from "./widgets/ResumeScore";
import AnalyticsWidget from "./widgets/AnalyticsWidget";

export default function PlatformPreview() {
  return (
    <section className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >

          <span className="rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700">

            PLATFORM PREVIEW

          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">

            Everything In One Dashboard

          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">

            Experience how students, mentors, alumni and recruiters
            collaborate inside BridgeCampus.

          </p>

        </motion.div>

        {/* Dashboard */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mt-20 rounded-[40px] border border-slate-200 bg-white/70 backdrop-blur-2xl shadow-2xl p-8"
        >

          <div className="grid lg:grid-cols-[260px_1fr] gap-8">

            {/* Sidebar */}

            <Sidebar />

            {/* Dashboard */}

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

  <AIRecommendation />

  <AnalyticsWidget />

  <ResumeScore />

</div>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

function Progress({ label, value }) {
  return (
    <div>

      <div className="mb-2 flex justify-between">

        <span className="text-slate-700 font-medium">

          {label}

        </span>

        <span className="text-sky-600 font-semibold">

          {value}%

        </span>

      </div>

      <div className="h-2 rounded-full bg-slate-200">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
        />

      </div>

    </div>
  );
}