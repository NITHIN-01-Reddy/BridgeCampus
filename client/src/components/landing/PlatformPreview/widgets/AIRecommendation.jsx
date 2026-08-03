import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import DashboardCard from "../DashboardCard";

const skills = [
  {
    name: "React.js",
    progress: 94,
  },
  {
    name: "Node.js",
    progress: 88,
  },
  {
    name: "AWS",
    progress: 72,
  },
];

export default function AIRecommendation() {
  return (
    <DashboardCard title="AI Recommendation">
      <div className="space-y-5">

        <div className="flex items-center gap-3 rounded-2xl bg-sky-50 p-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white">

            <Sparkles size={22} />

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">

              Full Stack Engineer

            </h4>

            <p className="text-sm text-slate-600">

              94% Career Match

            </p>

          </div>

        </div>

        {skills.map((skill) => (
          <div key={skill.name}>

            <div className="mb-2 flex justify-between">

              <span className="font-medium text-slate-700">
                {skill.name}
              </span>

              <span className="font-semibold text-sky-600">
                {skill.progress}%
              </span>

            </div>

            <div className="h-2 rounded-full bg-slate-200">

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
              />

            </div>

          </div>
        ))}

        <button className="mt-3 flex items-center gap-2 font-semibold text-sky-600 hover:text-sky-700">

          View Career Roadmap

          <ArrowRight size={18} />

        </button>

      </div>
    </DashboardCard>
  );
}