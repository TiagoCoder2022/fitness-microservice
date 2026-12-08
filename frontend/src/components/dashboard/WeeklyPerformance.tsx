import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const weeklyData = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 80 },
  { day: 'Wed', value: 45 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 70 },
  { day: 'Sat', value: 55 },
  { day: 'Sun', value: 85 },
];


const WeeklyPerformance = () => {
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

          <div className="flex items-center gap-1 rounded-full bg-[#52B788]/15 px-3 py-1">
            <TrendingUp size={14} className="text-[#52B788]" />

            <span className="text-xs font-semibold text-[#52B788]">+12%</span>
          </div>
        </div>


        <div className="flex h-40 items-end justify-between gap-2 lg:h-48 lg:gap-4">
          {weeklyData.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: 0.3 + index * 0.08,
                duration: 0.6,
                ease:'easeOut'
              }}
              style={{ transformOrigin: 'bottom'}}
              className="flex h-full flex-1 flex-col intems-center justify-end gap-2"
            >
              <div
                style={{ height: `${item.value * 1.2}%` }}
                className={`w-full rounded-xl transition-all duration-300 ${ index === 3 ? 'bg-gradient-to-b from-[#52B788] to-[#A0E8AF]' : 'bg-gradient-to-b from-[#89C2D9] to-[#A0E8AF] opacity-60' }`}
              />
              
              <span className="text-[10px] font-medium text-[#6C757D] sm:text-xs flex justify-center">
                {item.day}
              </span>
              
            </motion.div>
          ))}
        </div>
      </div>

    </motion.section>
  )
}

export default WeeklyPerformance;