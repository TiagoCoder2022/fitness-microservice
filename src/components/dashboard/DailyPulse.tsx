import { motion } from 'framer-motion';
import CalorieWheel from '../effects/CalorieWheel';
import { Footprints, Moon } from 'lucide-react';

const DailyPulse = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="glass-card rounded-3xl p-5 sm:p-6"
    >
      <h2 className="mb-5 text-lg font-semibold text-[#2B2D42]">
        Daily Pulse
      </h2>

      <div className="flex w-full items-center gap-3 sm:gap-5">
        <div className="flex shrink-0 justify-center">
          <CalorieWheel current={1840} goal={2500} size={150} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="glass-button flex items-center gap-3 rounded-2xl p-3 sm:p-4">
            <Footprints
              size={20}
              className="shrink-0 text-[#52B788]"
            />

            <div>
              <p className="text-sm font-semibold text-[#2B2D42]">
                8,432
              </p>

              <p className="text-xs text-[#6C757D]">
                Steps
              </p>
            </div>
          </div>

          <div className="glass-button flex items-center gap-3 rounded-2xl p-3 sm:p-4">
            <Moon
              size={20}
              className="shrink-0 text-[#4CC9F0]"
            />

            <div>
              <p className="text-sm font-semibold text-[#2B2D42]">
                7h 20m
              </p>

              <p className="text-xs text-[#6C757D]">
                Sleep
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default DailyPulse;