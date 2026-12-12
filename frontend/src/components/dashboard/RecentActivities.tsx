import { motion } from 'framer-motion';
import { Link } from "react-router-dom";
import ActivityList from "../activities/ActivityList";
import { toActivityItem } from "@/utils/activityMapper";
import type { ActivityResponse } from "@/services/activityService";

interface Props {
  activities: ActivityResponse[];
  loading: boolean;
}

const RecentActivities = ({ activities, loading }: Props) => {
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

        <Link
          to="/activities"
          className="text-sm font-semibold text-[#52B788] transition-colors hover:text-[#409B70]"
        >
          View all
        </Link>
      </div>

      {loading ? (
        <p className="py-6 text-center text-[#6C757D]">Loading...</p>
      ) : (
        <ActivityList activities={activities.map(toActivityItem)} />
      )}
    </motion.section>
  );
};

export default RecentActivities;