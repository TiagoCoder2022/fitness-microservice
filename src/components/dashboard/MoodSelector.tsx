import { motion } from "framer-motion";
import { Brain, Moon, Zap } from "lucide-react";

const moodCards = [
  {
    label: 'Energized',
    icon: Zap,
    gradient: 'linear-gradient(135deg, #52B788 0%, #A0E8AF 100%)',
  },
  {
    label: 'Focused',
    icon: Brain,
    gradient: 'linear-gradient(135deg, #4CC9F0 0%, #89C2D9 100%)',
  },
  {
    label: 'Restful',
    icon: Moon,
    gradient: 'linear-gradient(135deg, #FFD6A5 0%, #FF9100 100%)',
  },
];

const MoodSelector = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <h2 className="mb-4 text-lg font-semibold text-[#2B2D42] sm:text-xl">
        How do you feel?
      </h2>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {moodCards.map((mood, index) => {
          const Icon = mood.icon;

          return (
            <motion.button
              key={mood.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.4 + index * 0.1,
                duration: 0.5,
              }}
              whileTap={{ scale: 0.95 }}
              style={{ background: mood.gradient }}
              className="
                flex aspect-square w-full flex-col
                items-center justify-center gap-2
                rounded-3xl text-white
                shadow-lg transition-transform
                hover:-translate-y-1
              "
              type="button"
            >
              <Icon size={26} strokeWidth={1.5} />

              <span className="text-xs font-semibold sm:text-sm">
                {mood.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.section>
  )
}

export default MoodSelector;