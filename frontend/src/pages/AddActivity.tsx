import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Footprints,
  Bike,
  Waves,
  Heart,
  Zap,
  Timer,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { createActivity } from '@/services/activityService';

const toLocalDateTime = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
};

const activityTypes = [
  { id: 'running', label: 'Running', icon: Footprints, gradient: 'linear-gradient(135deg, #52B788 0%, #A0E8AF 100%)' },
  { id: 'cycling', label: 'Cycling', icon: Bike, gradient: 'linear-gradient(135deg, #4CC9F0 0%, #89C2D9 100%)' },
  { id: 'swimming', label: 'Swimming', icon: Waves, gradient: 'linear-gradient(135deg, #FFD6A5 0%, #FF9100 100%)' },
  { id: 'yoga', label: 'Yoga', icon: Heart, gradient: 'linear-gradient(135deg, #C77DFF 0%, #E0AAFF 100%)' },
  { id: 'hiit', label: 'HIIT', icon: Zap, gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFD6A5 100%)' },
  { id: 'walking', label: 'Walking', icon: Timer, gradient: 'linear-gradient(135deg, #89C2D9 0%, #A0E8AF 100%)' },
];

const AddActivity: React.FC = () => {
  const navigate = useNavigate();
  const userId = useAppSelector((state) => state.auth.userId);

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [loading, setLoading] = useState(false);          // ← esta
  const [error, setError] = useState<string | null>(null); // ← e esta

  const isComplete = selectedType && duration && calories;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete || loading) return;

    if (!userId) {
      setError('You must be logged in.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const activity = await createActivity({
        userId,
        type: selectedType!.toUpperCase(),
        duration: Number(duration),
        caloriesBurned: Number(calories),
        startTime: toLocalDateTime(new Date()),
      });
      navigate(`/activity/${activity.id}`);
    } catch {
      setError('Could not log activity. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: '#EAF4F4',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px 24px',
          paddingTop: 'max(20px, env(safe-area-inset-top))',
          position: 'relative',
        }}
      >
        {/* Grabber */}
        <div
          style={{
            position: 'absolute',
            top: '8px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '40px',
            height: '4px',
            borderRadius: '2px',
            background: '#6C757D',
            opacity: 0.3,
          }}
        />
        <h1
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#2B2D42',
          }}
        >
          New Activity
        </h1>
        <button
          onClick={() => navigate(-1)}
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
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            cursor: 'pointer',
          }}
        >
          <X size={20} color="#2B2D42" />
        </button>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0 24px 40px',
        }}
      >
        <form onSubmit={handleSubmit}>
          {/* Activity Type Grid */}
          <div style={{ marginBottom: '24px' }}>
            <h2
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2B2D42',
                marginBottom: '16px',
              }}
            >
              Activity Type
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px',
              }}
            >
              {activityTypes.map((type, index) => {
                const isSelected = selectedType === type.id;
                return (
                  <motion.button
                    key={type.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedType(type.id)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '20px 12px',
                      borderRadius: '24px',
                      border: isSelected ? '2px solid rgba(255,255,255,0.8)' : '2px solid transparent',
                      background: isSelected ? type.gradient : 'rgba(255, 255, 255, 0.35)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 8px 25px rgba(0,0,0,0.15)' : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <type.icon
                      size={28}
                      color={isSelected ? '#FFFFFF' : '#6C757D'}
                      strokeWidth={1.5}
                    />
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: isSelected ? '#FFFFFF' : '#2B2D42',
                      }}
                    >
                      {type.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Duration Input */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ marginBottom: '20px' }}
          >
            <h2
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2B2D42',
                marginBottom: '12px',
              }}
            >
              Duration (minutes)
            </h2>
            <div className="glass-input" style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="number"
                placeholder="e.g. 45"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                style={{
                  flex: 1,
                  padding: '16px 20px',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: '#2B2D42',
                  fontVariantNumeric: 'tabular-nums',
                }}
              />
              <span
                style={{
                  paddingRight: '20px',
                  fontSize: '14px',
                  color: '#6C757D',
                  fontWeight: 500,
                }}
              >
                min
              </span>
            </div>
          </motion.div>

          {/* Calories Input */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ marginBottom: '32px' }}
          >
            <h2
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2B2D42',
                marginBottom: '12px',
              }}
            >
              Calories Burned
            </h2>
            <div className="glass-input" style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="number"
                placeholder="e.g. 350"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                style={{
                  flex: 1,
                  padding: '16px 20px',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: '#2B2D42',
                  fontVariantNumeric: 'tabular-nums',
                }}
              />
              <span
                style={{
                  paddingRight: '20px',
                  fontSize: '14px',
                  color: '#6C757D',
                  fontWeight: 500,
                }}
              >
                kcal
              </span>
            </div>
          </motion.div>

          {error && (
            <p
              role="alert"
              style={{ color: '#EF4444', fontSize: '14px', textAlign: 'center', marginBottom: '12px' }}
            >
              {error}
            </p>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileTap={{ scale: 0.97 }}
            style={{
              width: '100%',
              padding: '18px',
              borderRadius: '20px',
              border: 'none',
              background: isComplete
                ? 'linear-gradient(135deg, #52B788 0%, #A0E8AF 100%)'
                : 'rgba(255, 255, 255, 0.4)',
              color: isComplete ? '#FFFFFF' : '#6C757D',
              fontSize: '16px',
              fontWeight: 700,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              cursor: isComplete ? 'pointer' : 'not-allowed',
              boxShadow: isComplete ? '0 8px 25px rgba(82, 183, 136, 0.4)' : 'none',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            {loading ? 'Saving...' : 'Log Activity'}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default AddActivity;
