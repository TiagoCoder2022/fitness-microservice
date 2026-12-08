import React from 'react';
import { motion } from 'framer-motion';

interface CalorieWheelProps {
  current: number;
  goal: number;
  size?: number;
}

const CalorieWheel: React.FC<CalorieWheelProps> = ({ current, goal, size = 180 }) => {
  const r = 54;
  const circumference = 2 * Math.PI * r;
  const percentage = Math.min(current / goal, 1);
  const offset = circumference * (1 - percentage);

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg
        viewBox="0 0 120 120"
        style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#89C2D9" />
            <stop offset="100%" stopColor="#A0E8AF" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="8"
        />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#grad1)"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: '24px', fontWeight: 700, color: '#2B2D42', fontFamily: "'Space Mono', monospace" }}>
          {current}
        </span>
        <span style={{ fontSize: '12px', color: '#6C757D', fontWeight: 500, letterSpacing: '1px' }}>
          KCAL
        </span>
      </div>
    </div>
  );
};

export default CalorieWheel;
