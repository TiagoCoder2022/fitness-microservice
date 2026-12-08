import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Home, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { icon: Compass, label: 'Discover', path: '/discover' },
  { icon: Home, label: 'Home', path: '/dashboard' },
  { icon: User, label: 'Profile', path: '/profile' },
];

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        background: 'rgba(255, 255, 255, 0.5)',
        backdropFilter: 'blur(24px) saturate(150%)',
        WebkitBackdropFilter: 'blur(24px) saturate(150%)',
        border: '1px solid rgba(255, 255, 255, 0.6)',
        borderRadius: '32px',
        padding: '8px 16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        maxWidth: '320px',
        width: 'auto',
      }}
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="nav-glow"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #A0E8AF 0%, #89C2D9 100%)',
                  opacity: 0.25,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <item.icon
              size={24}
              color={isActive ? '#2B2D42' : '#6C757D'}
              fill={isActive ? '#2B2D42' : 'none'}
              strokeWidth={isActive ? 2.5 : 1.5}
              style={{
                transform: isActive ? 'scale(1.1)' : 'scale(1)',
                transition: 'transform 0.2s ease',
              }}
            />
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
