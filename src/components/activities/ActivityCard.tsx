import type { Activity } from "@/types/activity";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { Link } from "react-router";

interface ActivityCardProps {
  activity: Activity;
  index?: number;
}

const ActivityCard = ({ activity, index = 0 }: ActivityCardProps) => {
  const Icon = activity.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20}}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link
        to={`/activity/${activity.id}`}
        className="glass-card group flex items-center gap-3 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-5"
      >
        {/* Activity icon */}
        <div
          className="flex h-12 w-12 items-center shrink-0 justify-center rounded-2xl transition-colors duration-200 group-hover:bg-opacity-80 sm:h-14 sm:w-14"
          style={{ backgroundColor: activity.backgroundColor }}
        >
          <Icon 
            size={24}
            color={activity.color}
            strokeWidth={1.5}
          />
         </div>

        {/* Activity information */}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-[#2B2D42] sm:text-base">
            {activity.type}
          </h3>

          <p className="mt-1 text-xs text-[#6C757D] sm:text-sm">
            {activity.date}
          </p>
        </div>

        {/* Activity metrics */}
        <div className="shrink-0 text-right">
          <div className="flex items-center justify-end gap-1 text-sm font-semibold text-[#2B2D42]">
            <Flame size={15} color="#FF9100" />
            <span>{activity.calories} kcal</span>
          </div>

          <p className="mt-1 text-xs text-[#6C757D] sm:text-sm">
            {activity.duration}
          </p>
        </div>
      </Link>

    </motion.div>
  )
}

export default ActivityCard;