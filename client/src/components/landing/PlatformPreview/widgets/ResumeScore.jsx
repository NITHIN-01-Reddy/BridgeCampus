import { motion } from "framer-motion";
import { FileText, CheckCircle2 } from "lucide-react";
import DashboardCard from "../DashboardCard";

export default function ResumeScore() {
  return (
    <DashboardCard title="ATS Resume Score">

      <div className="flex flex-col items-center">

        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 120,
          }}
          className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
        >

          <div className="text-center">

            <h2 className="text-4xl font-bold">

              94

            </h2>

            <p className="text-sm">

              /100

            </p>

          </div>

        </motion.div>

        <div className="mt-6 flex items-center gap-2 text-emerald-600">

          <CheckCircle2 size={20} />

          Excellent Resume

        </div>

        <button className="mt-5 rounded-xl bg-slate-900 px-5 py-2 text-white hover:bg-slate-800">

          Improve Resume

        </button>

      </div>

    </DashboardCard>
  );
}