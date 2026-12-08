import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';


const DashboardHeader = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-6 flex items-center justify-between sm:mb-8"
    >
      <div>
        <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#2B2D42] sm:text-3xl">
          Good Morning, Alex
        </h1>

        <p className="mt-1 text-xs text-[#6C757D] sm:text-sm">
          Thuesday, December 3, Your daily overview
        </p>
      </div>

      {/* Desktop action */}
      <Link
        to="/add-activity"
        className="
          hidden items-center gap-2 rounded-full
          bg-[#52B788] px-5 py-3 text-sm font-semibold text-white
          shadow-md transition-all hover:bg-[#409B70] hover:shadow-lg
          lg:flex
        "
      >
        <Plus size={18} />
        Add Activity
      </Link>
    </motion.header>
  ) 
}

export default DashboardHeader;