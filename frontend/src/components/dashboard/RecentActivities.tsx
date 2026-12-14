import { motion } from 'framer-motion';
import { Link } from "react-router-dom";
import { Activity, Plus } from "lucide-react";
import ActivityList from "../activities/ActivityList";
import { toActivityItem } from "@/utils/activityMapper";
import type { ActivityResponse } from "@/services/activityService";

interface Props {
  activities: ActivityResponse[];
  loading: boolean;
}

const RecentActivities = ({ activities, loading }: Props) => {
  const isEmpty = !loading && activities.length === 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#2B2D42] sm:text-xl">
          Recent Activity
        </h2>

        {!isEmpty && (
          <Link
            to="/activities"
            className="text-sm font-semibold text-[#52B788] transition-colors hover:text-[#409B70]"
          >
            View all
          </Link>
        )}
      </div>

      {loading ? (
        <p className="py-6 text-center text-[#6C757D]">Loading...</p>
      ) : isEmpty ? (
        <div className="glass-card flex flex-col items-center rounded-3xl px-6 py-10 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#52B788]/15">
            <Activity size={26} className="text-[#52B788]" strokeWidth={1.5} />
          </div>

          <h3 className="text-base font-semibold text-[#2B2D42]">
            No activities yet
          </h3>
          <p className="mt-1 max-w-xs text-sm text-[#6C757D]">
            Log your first workout and it will show up here.
          </p>

          <Link
            to="/add-activity"
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-[#A0E8AF] to-[#89C2D9] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_25px_rgba(137,194,217,0.4)] transition-transform hover:scale-105"
          >
            <Plus size={16} />
            Log activity
          </Link>
        </div>
      ) : (
        <ActivityList activities={activities.map(toActivityItem)} />
      )}
    </motion.section>
  );
};

export default RecentActivities;