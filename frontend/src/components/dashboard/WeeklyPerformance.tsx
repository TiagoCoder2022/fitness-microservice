import type { ActivityResponse } from "@/services/activityService";
import { computeWeeklyStats } from "@/services/weeklyStats";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useMemo } from "react";

interface Props {
  activities: ActivityResponse[];
  loading: boolean;
}

// const weeklyData = [
//   { day: "Mon", value: 65 },
//   { day: "Tue", value: 80 },
//   { day: "Wed", value: 45 },
//   { day: "Thu", value: 90 },
//   { day: "Fri", value: 70 },
//   { day: "Sat", value: 55 },
//   { day: "Sun", value: 85 },
// ];

const WeeklyPerformance = ({ activities, loading }: Props) => {
  const stats = useMemo(() => computeWeeklyStats(activities), [activities]);
  const maxMinutes = Math.max(...stats.days.map((d) => d.minutes), 1);

  const change = stats.changePct;
  const isUp = change !== null && change >= 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.6 }}
    >
      <div className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#2B2D42] sm:text-xl">
            Weekly Performance
          </h2>

          {!loading && change !== null && (
            <div
              className={`flex items-center gap-1 rounded-full px-3 py-1 ${
                isUp ? "bg-[#52B788]/15" : "bg-[#FF6B6B]/15"
              }`}
            >
              {isUp ? (
                <TrendingUp size={14} className="text-[#52B788]" />
              ) : (
                <TrendingDown size={14} className="text-[#FF6B6B]" />
              )}
              <span
                className={`text-xs font-semibold ${isUp ? "text-[#52B788]" : "text-[#FF6B6B]"}`}
              >
                {change > 0 ? "+" : ""}
                {change}%
              </span>
            </div>
          )}
        </div>

        {!loading && (
          <p className="mb-4 text-xs text-[#6C757D] sm:text-sm">
            {stats.totalMinutes} min · {stats.totalWorkouts}{" "}
            {stats.totalWorkouts === 1 ? "workout" : "workouts"} this week
          </p>
        )}

        <div className="flex h-40 items-end justify-between gap-2 lg:h-48 lg:gap-4">
          {stats.days.map((day, index) => {
            const pct = loading
              ? 30
              : Math.max((day.minutes / maxMinutes) * 100, 4);
            const empty = !loading && day.minutes === 0;

            return (
              <div
                key={day.label}
                title={
                  loading
                    ? undefined
                    : `${day.minutes} min · ${day.calories} kcal`
                }
                className="flex h-full flex-1 flex-col items-center gap-2"
              >
                <div className="flex w-full flex-1 items-end">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      delay: 0.3 + index * 0.08,
                      duration: 0.6,
                      ease: "easeOut",
                    }}
                    style={{ height: `${pct}%`, transformOrigin: "bottom" }}
                    className={`w-full rounded-xl transition-[height] duration-500 ${
                      loading
                        ? "animate-pulse bg-[#89C2D9]/30"
                        : empty
                          ? "bg-[#6C757D]/15"
                          : day.isToday
                            ? "bg-gradient-to-b from-[#52B788] to-[#A0E8AF]"
                            : "bg-gradient-to-b from-[#89C2D9] to-[#A0E8AF] opacity-60"
                    }`}
                  />
                </div>

                <span
                  className={`text-[10px] sm:text-xs ${
                    day.isToday
                      ? "font-bold text-[#2B2D42]"
                      : "font-medium text-[#6C757D]"
                  }`}
                >
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default WeeklyPerformance;
