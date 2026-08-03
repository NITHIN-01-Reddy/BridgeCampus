import { motion } from "framer-motion";
import {
  Sparkles,
  GraduationCap,
  Briefcase,
  Calendar,
  MessageCircle,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";

const floatAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function HeroRight() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex items-center justify-center w-full mt-12 lg:mt-0"
    >
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[130px]" />

      {/* Dashboard */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}

        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h3 className="text-white font-semibold text-lg">
              BridgeCampus Dashboard
            </h3>

            <p className="text-sm text-gray-400">
              AI Powered Learning Platform
            </p>
          </div>

          <Sparkles className="text-cyan-400" size={24} />
        </div>

        {/* Stats */}

        <div className="grid grid-cols-3 gap-4 p-6">
          <DashboardStat
            icon={<Users size={20} />}
            title="Students"
            value="12.8K"
          />

          <DashboardStat
            icon={<TrendingUp size={20} />}
            title="Placements"
            value="94%"
          />

          <DashboardStat
            icon={<GraduationCap size={20} />}
            title="Courses"
            value="320+"
          />
        </div>

        {/* Activity */}

        <div className="space-y-4 px-6 pb-6">

          <DashboardRow
            color="bg-cyan-500"
            title="Machine Learning Bootcamp"
            subtitle="420 students enrolled"
          />

          <DashboardRow
            color="bg-purple-500"
            title="Web Development"
            subtitle="Next Live Session"
          />

          <DashboardRow
            color="bg-green-500"
            title="Resume Review"
            subtitle="AI Feedback Ready"
          />
        </div>
      </motion.div>

      {/* AI Card */}

      <motion.div
        {...floatAnimation}
        className="absolute -top-10 -left-8 bg-white rounded-2xl shadow-2xl p-4 w-60"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="text-blue-600" />

          <div>
            <h4 className="font-semibold">
              AI Recommendation
            </h4>

            <p className="text-sm text-gray-500">
              Full Stack Career Path
            </p>
          </div>
        </div>

        <div className="mt-4 h-2 rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-blue-600 w-[82%]" />
        </div>

        <p className="text-xs mt-2 text-gray-500">
          82% Match
        </p>
      </motion.div>

      {/* Course */}

      <motion.div
        {...floatAnimation}
        transition={{
          delay: 0.3,
        }}
        className="absolute top-28 -right-10 bg-white rounded-2xl shadow-xl p-4 w-56"
      >
        <div className="flex items-center gap-3">
          <GraduationCap className="text-purple-600" />

          <div>
            <h4 className="font-semibold">
              React Mastery
            </h4>

            <p className="text-sm text-gray-500">
              Progress 78%
            </p>
          </div>
        </div>
      </motion.div>

      {/* Webinar */}

      <motion.div
        {...floatAnimation}
        transition={{
          delay: 0.5,
        }}
        className="absolute bottom-20 -left-10 bg-white rounded-2xl shadow-xl p-4 w-60"
      >
        <div className="flex items-center gap-3">
          <Calendar className="text-orange-500" />

          <div>
            <h4 className="font-semibold">
              AI Webinar
            </h4>

            <p className="text-sm text-gray-500">
              Starts in 25 mins
            </p>
          </div>
        </div>
      </motion.div>

      {/* Job */}

      <motion.div
        {...floatAnimation}
        transition={{
          delay: 0.8,
        }}
        className="absolute bottom-4 right-0 bg-white rounded-2xl shadow-xl p-4 w-56"
      >
        <div className="flex items-center gap-3">
          <Briefcase className="text-green-600" />

          <div>
            <h4 className="font-semibold">
              Google Internship
            </h4>

            <p className="text-sm text-gray-500">
              Applied Successfully
            </p>
          </div>

          <CheckCircle2
            className="text-green-500 ml-auto"
            size={20}
          />
        </div>
      </motion.div>

      {/* Chat */}

      <motion.div
        {...floatAnimation}
        transition={{
          delay: 1,
        }}
        className="absolute top-2/3 right-[-30px] bg-cyan-500 text-white rounded-full px-5 py-3 shadow-xl flex items-center gap-2"
      >
        <MessageCircle size={18} />

        Mentor replied
      </motion.div>
    </motion.div>
  );
}

function DashboardStat({ icon, title, value }) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
      <div className="text-cyan-400">{icon}</div>

      <h3 className="text-2xl font-bold mt-3 text-white">
        {value}
      </h3>

      <p className="text-gray-400 text-sm">
        {title}
      </p>
    </div>
  );
}

function DashboardRow({ color, title, subtitle }) {
  return (
    <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
      <div className={`w-3 h-3 rounded-full ${color}`} />

      <div>
        <h4 className="text-white font-medium">
          {title}
        </h4>

        <p className="text-gray-400 text-sm">
          {subtitle}
        </p>
      </div>
    </div>
  );
}