import DashboardCard from "../DashboardCard";
import { TrendingUp } from "lucide-react";

export default function AnalyticsWidget() {
  return (
    <DashboardCard title="Learning Analytics">

      <div className="space-y-6">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-slate-500">

              Weekly Progress

            </p>

            <h3 className="text-3xl font-bold text-slate-900">

              +18%

            </h3>

          </div>

          <div className="rounded-2xl bg-emerald-100 p-4 text-emerald-600">

            <TrendingUp size={28} />

          </div>

        </div>

        <div className="flex h-32 items-end justify-between gap-3">

          {[45, 70, 52, 88, 60, 95, 78].map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-xl bg-gradient-to-t from-sky-600 to-cyan-400"
              style={{
                height: `${height}%`,
              }}
            />
          ))}

        </div>

      </div>

    </DashboardCard>
  );
}