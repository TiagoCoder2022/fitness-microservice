import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Compass, Home, Settings, TrendingUp, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuraLogo from './AuraLogo';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/dashboard' },
  { icon: Activity, label: 'Activities', path: '/activities' },
  { icon: Compass, label: 'Discover', path: '/discover' },
  { icon: TrendingUp, label: 'Progress', path: '/progress' }, // rota ainda não existe
  { icon: User, label: 'Profile', path: '/profile' },
];

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const renderItem = (item: { icon: typeof Home; label: string; path: string }) => {
    const isActive = pathname === item.path;
    return (
      <button
        key={item.path}
        onClick={() => navigate(item.path)}
        className="relative flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-white/40"
      >
        {isActive && (
          <motion.div
            layoutId="sidebar-active"
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, #A0E8AF 0%, #89C2D9 100%)',
              opacity: 0.3,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        )}
        <item.icon
          size={22}
          color={isActive ? '#2B2D42' : '#6C757D'}
          strokeWidth={isActive ? 2.5 : 1.5}
          className="relative"
        />
        <span
          className="relative text-[15px]"
          style={{
            color: isActive ? '#2B2D42' : '#6C757D',
            fontWeight: isActive ? 600 : 500,
          }}
        >
          {item.label}
        </span>
      </button>
    );
  };

  return (
    <nav
      className="flex h-full flex-col border-r border-white/60 px-4 py-6"
      style={{
        background: 'rgba(255, 255, 255, 0.5)',
        backdropFilter: 'blur(24px) saturate(150%)',
        WebkitBackdropFilter: 'blur(24px) saturate(150%)',
      }}
    >
      {/* Logo */}
      <div className="mb-8 flex items-center gap-3 px-4">
        <AuraLogo size={40} />
        <span className="text-2xl font-bold text-[#2B2D42]">Aura</span>
      </div>

      {/* Navegação principal */}
      <div className="flex flex-col gap-1">{navItems.map(renderItem)}</div>

      {/* Configurações na parte inferior */}
      <div className="mt-auto">
        {renderItem({ icon: Settings, label: 'Configurações', path: '/settings' })}
      </div>
    </nav>
  );
};

export default Sidebar;