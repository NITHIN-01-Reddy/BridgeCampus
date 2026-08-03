import {
  LayoutDashboard,
  GraduationCap,
  Sparkles,
  Briefcase,
  MessageCircle,
  CalendarDays,
  Settings,
} from "lucide-react";

const items = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
  },
  {
    icon: GraduationCap,
    title: "Courses",
  },
  {
    icon: Sparkles,
    title: "AI Mentor",
  },
  {
    icon: Briefcase,
    title: "Jobs",
  },
  {
    icon: CalendarDays,
    title: "Webinars",
  },
  {
    icon: MessageCircle,
    title: "Community",
  },
  {
    icon: Settings,
    title: "Settings",
  },
];

export default function Sidebar() {
  return (
    <div className="h-full rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-xl p-5 shadow-lg">

      <div className="mb-8">

        <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">

          B

        </div>

        <h2 className="mt-4 font-bold text-xl text-slate-900">

          BridgeCampus

        </h2>

      </div>

      <div className="space-y-2">

        {items.map((item) => (
          <button
            key={item.title}
            className="group flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-sky-50"
          >
            <item.icon
              size={20}
              className="text-slate-600 group-hover:text-sky-600"
            />

            <span className="font-medium text-slate-700 group-hover:text-sky-700">
              {item.title}
            </span>
          </button>
        ))}

      </div>
    </div>
  );
}