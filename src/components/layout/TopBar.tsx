import React from 'react';
import { Bell } from 'lucide-react';

const TopBar: React.FC = () => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
  });

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px 24px',
        paddingTop: 'max(12px, env(safe-area-inset-top))',
      }}
    >
      {/* Live Status Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255, 255, 255, 0.5)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          borderRadius: '32px',
          padding: '8px 20px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        }}
      >
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#52B788',
            animation: 'pulse-dot 2s infinite ease-in-out',
          }}
        />
        <span style={{ fontSize: '13px', fontWeight: 600, color: '#2B2D42' }}>
          {dateStr}, {timeStr}
        </span>
      </div>

      {/* Notification Bell */}
      <button
        style={{
          position: 'absolute',
          right: '24px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
          cursor: 'pointer',
        }}
      >
        <Bell size={18} color="#2B2D42" strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default TopBar;
