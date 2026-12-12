import { Droplets, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useHydration } from "@/hooks/useHydration";

const SEGMENTS = 12;

const getSegmentCoordinates = (index: number) => {
  const centerX = 150;
  const centerY = 140;

  const innerRadius = 88;
  const outerRadius = 108;

  // Distribui os marcadores ao longo de 180 graus
  const angle = 180 - ((index + 0.5) * 180) / SEGMENTS;
  const radians = (angle * Math.PI) / 180;

  return {
    x1: centerX + innerRadius * Math.cos(radians),
    y1: centerY - innerRadius * Math.sin(radians),
    x2: centerX + outerRadius * Math.cos(radians),
    y2: centerY - outerRadius * Math.sin(radians),
  };
};

const HydrationCard = () => {
  const { summary, loading, adding, error, add } = useHydration();

  const consumed = summary?.consumedMl ?? 0;
  const dailyGoal = summary?.goalMl ?? 2000;

  const progress =
    dailyGoal > 0 ? Math.min((consumed / dailyGoal) * 100, 100) : 0;
  const filledSegments = Math.round((progress / 100) * SEGMENTS);
  const remaining = Math.max(dailyGoal - consumed, 0);

  return (
    <section className="glass-card rounded-3xl p-6">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Droplets size={18} className="text-cyan-500" />

            <span className="text-sm font-medium text-[#6C757D]">
              Hydration
            </span>
          </div>

          <h2 className="text-xl font-semibold text-[#2B2D42]">
            Daily water intake
          </h2>
        </div>

        <div className="rounded-2xl bg-cyan-500/10 p-3">
          <Droplets size={22} className="text-cyan-500" />
        </div>
      </div>

      {/* Semicircular progress */}
      <div
        className="relative mx-auto w-full max-w-[300px]"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Daily hydration progress"
      >
        <svg
          viewBox="0 0 300 175"
          className="h-auto w-full overflow-visible"
          fill="none"
        >
          {Array.from({ length: SEGMENTS }).map((_, index) => {
            const coordinates = getSegmentCoordinates(index);
            const isFilled = index < filledSegments;

            return (
              <motion.line
                key={index}
                x1={coordinates.x1}
                y1={coordinates.y1}
                x2={coordinates.x2}
                y2={coordinates.y2}
                stroke={isFilled ? "#42B8CE" : "#E9ECEF"}
                strokeWidth="9"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                }}
              />
            );
          })}
        </svg>

        {/* Center information */}
        <div className="absolute inset-x-0 bottom-1 flex flex-col items-center">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-[#2B2D42] sm:text-4xl">
              {(consumed / 1000).toFixed(1)}L
            </span>

            <span className="text-sm text-[#9AA3AA]">
              / {(dailyGoal / 1000).toFixed(1)}L
            </span>
          </div>

          <span className="mt-1 text-sm font-medium text-cyan-600">
            {Math.round(progress)}% completed
          </span>
        </div>
      </div>

      {/* Progress information */}
      <div className="mt-3 flex items-center justify-between text-xs text-[#9AA3AA]">
        <span>0L</span>

        <span>
          {remaining > 0
            ? `${(remaining / 1000).toFixed(1)}L remaining`
            : "Daily goal completed!"}
        </span>

        <span>{(dailyGoal / 1000).toFixed(1)}L</span>
      </div>

      {/* Quick add */}
      <div className="mt-6 border-t border-[#E9ECEF] pt-5">
        <p className="mb-3 text-sm font-medium text-[#6C757D]">Quick add</p>

        <div className="grid grid-cols-3 gap-2">
          {[250, 500, 750].map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => add(amount)}
              disabled={loading || adding}
              className="flex items-center justify-center gap-1 rounded-xl border border-[#E9ECEF] bg-white/50 px-2 py-3 text-sm text-[#6C757D] transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-600"
            >
              <Plus size={14} />
              {amount}ml
            </button>
          ))}

          {error && (
            <p role="alert" className="mt-3 text-center text-xs text-red-500">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default HydrationCard;
