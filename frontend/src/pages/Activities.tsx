import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ActivityList from '@/components/activities/ActivityList';
import { useActivities } from '@/hooks/useActivities';
import { toActivityItem } from '@/utils/activityMapper';

const Activities = () => {
  const navigate = useNavigate();
  const { activities, loading, error, refetch } = useActivities();
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}        
      >
        <div className="mb-5 flex items-center justify-between sm:mb-6">
          <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
            Activity History
          </h2>

          <button
            onClick={() => navigate('/add-activity')}
            aria-label="Add Activity"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#52B788]/15 text-[#52B788] transition-colors hover:bg-[#52B788]/25"
          >
            <Plus size={20} />
          </button>
        </div>
        {loading && <p className="py-10 text-center text-[#6C757D]">Loading activities...</p>}

        {error && (
          <div className="py-10 text-center">
            <p className="mb-3 text-red-500">{error}</p>
            <button onClick={refetch} className="text-sm font-semibold text-[#2B2D42] underline">
              Try again
            </button>
          </div>
        )}

        {!loading && !error && activities.length === 0 && (
          <p className="py-10 text-center text-[#6C757D]">
            No activities yet. Tap + to log your first one.
          </p>
        )}

        {!loading && !error && activities.length > 0 && (
          <ActivityList activities={activities.map(toActivityItem)} />
        )}
      </motion.div>
    </div>
  )
}

export default Activities
