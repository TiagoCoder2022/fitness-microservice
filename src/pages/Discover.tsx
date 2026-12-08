import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, PersonStanding, Bike, Waves, Mountain, Wind } from 'lucide-react';
import GradientBg from '../components/effects/GradientBg';

const categories = [
  { label: 'Strength', icon: Dumbbell, color: '#52B788', count: '24 workouts' },
  { label: 'Flexibility', icon: PersonStanding, color: '#C77DFF', count: '18 workouts' },
  { label: 'Cardio', icon: Bike, color: '#4CC9F0', count: '32 workouts' },
  { label: 'Swimming', icon: Waves, color: '#FF9100', count: '12 workouts' },
  { label: 'Outdoor', icon: Mountain, color: '#52B788', count: '15 workouts' },
  { label: 'Mindfulness', icon: Wind, color: '#89C2D9', count: '20 workouts' },
];

const Discover: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100dvh',
        overflow: 'hidden',
        paddingTop: '80px',
        paddingBottom: '100px',
        paddingLeft: '24px',
        paddingRight: '24px',
      }}
    >
      <GradientBg />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#2B2D42',
            lineHeight: 1.1,
            letterSpacing: '-0.5px',
            marginBottom: '8px',
          }}
        >
          Discover
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            fontSize: '16px',
            color: '#6C757D',
            marginBottom: '32px',
          }}
        >
          Explore new ways to move
        </motion.p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}
        >
          {categories.map((cat, index) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.08 }}
              whileTap={{ scale: 0.95 }}
              className="glass-card"
              style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '16px',
                  background: `${cat.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <cat.icon size={24} color={cat.color} strokeWidth={1.5} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#2B2D42',
                    marginBottom: '2px',
                  }}
                >
                  {cat.label}
                </div>
                <div style={{ fontSize: '12px', color: '#6C757D' }}>{cat.count}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: '32px' }}
        >
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 600,
              color: '#2B2D42',
              marginBottom: '16px',
            }}
          >
            Featured
          </h2>
          <div
            className="glass-card"
            style={{
              padding: '24px',
              background: 'linear-gradient(135deg, rgba(160, 232, 175, 0.3) 0%, rgba(137, 194, 217, 0.3) 100%)',
            }}
          >
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#2B2D42',
                marginBottom: '8px',
              }}
            >
              30-Day Challenge
            </h3>
            <p
              style={{
                fontSize: '14px',
                color: '#6C757D',
                lineHeight: 1.5,
                marginBottom: '16px',
              }}
            >
              Build a consistent habit with daily guided workouts tailored to your fitness level.
            </p>
            <button
              style={{
                padding: '12px 24px',
                borderRadius: '16px',
                border: 'none',
                background: 'linear-gradient(135deg, #A0E8AF 0%, #89C2D9 100%)',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(137, 194, 217, 0.3)',
              }}
            >
              Start Challenge
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Discover;
