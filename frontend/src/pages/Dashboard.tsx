import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import WeeklyPerformance from '@/components/dashboard/WeeklyPerformance';
import DailyPulse from '@/components/dashboard/DailyPulse';
import WeekGoal from '@/components/dashboard/WeekGoal';
import HydrationCard from '@/components/dashboard/HydrationCard';
import MoodSelector from '@/components/dashboard/MoodSelector';
import RecentActivities from '@/components/dashboard/RecentActivities';
import { motion } from 'framer-motion';
import { useActivities } from "@/hooks/useActivities";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { activities, loading } = useActivities();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <DashboardHeader />

      {/* Grid dividido em 3 frações no desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Coluna Esquerda (Maior - ocupa 2 de 3 colunas) */}
        <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">
          <WeekGoal
            completedWorkouts={3}
            targetWorkouts={5}
            source="PERSONAL"
          />
          <WeeklyPerformance activities={activities} loading={loading} />
          <RecentActivities
            activities={activities.slice(0, 3)}
            loading={loading}
          />
        </div>

        {/* Coluna Direita (Menor - ocupa 1 de 3 colunas) */}
        <div className="lg:col-span-1 flex flex-col gap-6 lg:gap-8">
          <MoodSelector />
          <DailyPulse />
          <HydrationCard />
        </div>
      </div>

      {/* Mobile Add Activity Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          delay: 0.8,
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate("/add-activity")}
        aria-label="Add activity"
        className="
          fixed bottom-28 right-6 z-40
          flex h-14 w-14 items-center justify-center
          rounded-full
          bg-gradient-to-br from-[#A0E8AF] to-[#89C2D9]
          shadow-lg shadow-[#89C2D9]/40
          transition-transform hover:scale-105
          lg:hidden
        "
      >
        <Plus size={28} color="#FFFFFF" strokeWidth={2} />
      </motion.button>
    </main>
  );
};

export default Dashboard;
