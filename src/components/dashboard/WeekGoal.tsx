
import { motion } from 'framer-motion';
import { CalendarDays, Check, Trophy } from 'lucide-react';

interface WeekGoalProps {
  completedWorkouts: number;
  targetWorkouts: number;
  source: 'PERSONAL' | 'CHALLENGE';
}

  const days = [
    { label: 'M', completed: true },
    { label: 'T', completed: true },
    { label: 'W', completed: true },
    { label: 'T', completed: false },
    { label: 'F', completed: false },
    { label: 'S', completed: false },
    { label: 'S', completed: false },
  ];

const WeekGoal = ({
  completedWorkouts,
  targetWorkouts,
  source,
}: WeekGoalProps) => {
  const progress = targetWorkouts > 0
    ? Math.min((completedWorkouts / targetWorkouts) * 100, 100)
    : 0;

  const remaining = Math.max(targetWorkouts - completedWorkouts, 0);

  return (
    <section className="glass-card rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">            
            <h2 className="text-lg font-semibold text-[#2B2D42]">
              Weekly Goal
            </h2>
          </div>

          {/* <p className="mt-1 text-xs text-[#6C757D] sm:text-sm">
            {source === 'CHALLENGE' ? 'Challenge goal' : 'Your weekly goal'}
          </p> */}
        </div>

        <div className="flex p-3 items-center justify-center rounded-2xl bg-[#FF9100]/15 transition-colors duration-200">              
          <Trophy size={22} color={'#FF9100'} strokeWidth={1.5} />
        </div>
      </div>

      <div className="mb-3 flex items-end justify-between">
        <div>
          <span className="text-4xl font-bold text-[#2B2D42]">
            {completedWorkouts}
          </span>
          <span className="ml-2 text-[#6C757D]">
            of {targetWorkouts} workouts
          </span>
        </div>

        <span className="text-lg font-semibold text-[#2B2D42]">
          {Math.round(progress)}%
        </span>
      </div>

      <div
        className="h-3 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Weekly workout goal progress"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#89C2D9] to-[#A0E8AF]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-gray-400">
          {remaining === 0
            ? 'Weekly goal completed!'
            : `${remaining} workouts remaining`}
        </span>

        <span className="text-gray-500">
          {source === 'CHALLENGE' ? '30-Day Challenge' : 'Personal goal'}
        </span>
      </div>

      {/* Weekly target */}
      <div className="mt-6 border-t border-[#E5E7EB] pt-5">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-[#6C757D]">
            <CalendarDays size={16} />
            <span>Weekly target</span>
          </div>

          <span className="text-sm font-semibold text-[#2B2D42]">
            {targetWorkouts} workouts
          </span>
        </div>

        {/* Week days */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <div
              key={`${day.label}-${index}`}
              className="flex flex-col items-center gap-2"
            >
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors lg:h-9 lg:w-9 ${
                  day.completed
                    ? 'bg-[#52B788] text-white'
                    : 'bg-[#E9ECEF] text-[#6C757D]'
                }`}
              >
                {day.completed ? (
                  <Check size={17} strokeWidth={2} />
                ) : (
                  <span className="text-sm">{day.label}</span>
                )}
              </div>

              <span className="text-xs text-[#6C757D]">
                {day.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeekGoal;
