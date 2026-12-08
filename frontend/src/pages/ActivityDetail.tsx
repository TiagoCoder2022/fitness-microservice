import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Timer,
  Flame,
  Heart,
  ArrowLeft,
  Share2,
  Plus,
  Sparkles,
  TrendingUp,
  Activity,
  Clock,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import GradientBg from '../components/effects/GradientBg';
import { getActivityRecommendation } from '@/services/recommendationService';
import { getActivity, type ActivityResponse } from '@/services/activityService';
import type { Recommendation } from '@/types/recommendation';
import { useAppSelector } from '@/store/hooks';
import { getTypeStyle } from '@/utils/activityMapper';

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

const ActivityDetail: React.FC = () => {
  const navigate = useNavigate();
const { id } = useParams();
const token = useAppSelector((state) => state.auth.token);

const [activity, setActivity] = useState<ActivityResponse | null>(null);
const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
    if (!id || !token) return; // o token chega ao Redux depois do primeiro render

    let cancelled = false;

    async function load(activityId: string) {
      try {
        const data = await getActivity(activityId);
        if (cancelled) return;
        setActivity(data);
      } catch {
        if (!cancelled) setError('Could not load this activity.');
        return;
      }

      try {
        const rec = await getActivityRecommendation(activityId);
        if (!cancelled) setRecommendation(rec);
      } catch {
        // A análise é gerada de forma assíncrona (RabbitMQ), pode ainda não existir
      }
    }

    load(id);
    return () => {
      cancelled = true;
    };
  }, [id, token]);

  if (error) {
    return (
      <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[#EAF4F4]">
        <p className="text-red-500">{error}</p>
        <button onClick={() => navigate(-1)} className="text-sm font-semibold text-[#2B2D42] underline">
          Go back
        </button>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#EAF4F4] text-[#6C757D]">
        Loading...
      </div>
    );
  }

  const { label, color } = getTypeStyle(activity.type);

  const stats = [
    { label: 'Duration', value: `${activity.duration} min`, icon: Timer },
    { label: 'Calories', value: `${activity.caloriesBurned} kcal`, icon: Flame },
    { label: 'Started', value: formatTime(activity.startTime), icon: Clock },
  ];

  const insights = recommendation
    ? [
        recommendation.recommendation,
        ...recommendation.improvements,
        ...recommendation.suggestions,
        ...recommendation.safety,
      ].filter(Boolean)
    : [];

  const insightStyles = [
    { bg: 'rgba(82, 183, 136, 0.15)', icon: <Activity size={14} color="#52B788" /> },
    { bg: 'rgba(76, 201, 240, 0.15)', icon: <TrendingUp size={14} color="#4CC9F0" /> },
    { bg: 'rgba(255, 145, 0, 0.15)', icon: <Heart size={14} color="#FF9100" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: '#EAF4F4',
        overflowY: 'auto',
      }}
    >
      {/* Hero Section with Mesh Gradient */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '55vh',
          borderRadius: '0 0 40px 40px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GradientBg variant="mesh" />

        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute',
            top: 'max(20px, env(safe-area-inset-top))',
            left: '24px',
            zIndex: 10,
            width: '44px',
            height: '44px',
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
          <ArrowLeft size={22} color="#2B2D42" />
        </motion.button>

        {/* Share Button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            position: 'absolute',
            top: 'max(20px, env(safe-area-inset-top))',
            right: '24px',
            zIndex: 10,
            width: '44px',
            height: '44px',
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
          <Share2 size={20} color="#2B2D42" />
        </motion.button>

        {/* Floating Glass Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '28px',
              padding: '16px 32px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.08), inset 0 2px 10px rgba(255,255,255,0.5)',
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: 700, color }}>
              {label}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '24px',
              padding: '10px 24px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.08), inset 0 2px 10px rgba(255,255,255,0.5)',
            }}
          >
            <Sparkles size={16} color="#FF9100" />
            <span
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#2B2D42',
              }}
            >
              {recommendation ? 'AI Analysis Ready' : 'AI Analysis in progress'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Stats Ribbon */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          marginTop: '-30px',
          position: 'relative',
          zIndex: 5,
          padding: '0 24px',
        }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5 + index * 0.1,
              duration: 0.6,
              type: 'spring',
            }}
            style={{
              flex: 1,
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              padding: '16px',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            }}
          >
            <stat.icon
              size={20}
              style={{ color: '#FF9100', marginBottom: '8px' }}
              strokeWidth={1.5}
            />
            <span
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: '#2B2D42',
                fontFamily: "'Space Mono', monospace",
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                fontSize: '12px',
                color: '#6C757D',
                marginTop: '4px',
                fontWeight: 500,
              }}
            >
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* AI Insights Section */}
      <div style={{ padding: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '20px',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #FF9100 0%, #FFD6A5 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Sparkles size={20} color="#FFFFFF" />
            </div>
            <div>
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#2B2D42',
                }}
              >
                Aura's Insight
              </h2>
              <p style={{ fontSize: '12px', color: '#6C757D', fontWeight: 500 }}>
                Powered by AI
              </p>
            </div>
          </div>

          {/* Insight Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {insights.length === 0 ? (
                <p style={{ fontSize: '14px', color: '#6C757D', marginBottom: '24px' }}>
                  Aura is analyzing your workout. Check back in a moment.
                </p>
              ) : (            
                insights.map((insight, index) => {
                  const s = insightStyles[index % insightStyles.length];
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.0 + index * 0.15, duration: 0.5 }}
                      style={{
                        background: 'rgba(255, 255, 255, 0.6)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.6)',
                        borderRadius: '20px',
                        padding: '16px 20px',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.04)',
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '10px',
                          background: s.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        {s.icon}
                      </div>
                      <p
                        style={{
                          fontSize: '14px',
                          lineHeight: 1.5,
                          color: '#2B2D42',
                          fontWeight: 400,
                        }}
                      >
                        {insight}
                      </p>
                    </motion.div>
                  );
              })
            )}
          </div>

          {/* Recovery Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="glass-card"
            style={{ padding: '20px', marginBottom: '24px' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#2B2D42' }}>
                Recovery Score
              </span>
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#52B788',
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                87/100
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: '10px',
                borderRadius: '5px',
                background: 'rgba(0,0,0,0.05)',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '87%' }}
                transition={{ delay: 1.6, duration: 1.2, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  borderRadius: '5px',
                  background: 'linear-gradient(90deg, #52B788 0%, #A0E8AF 100%)',
                }}
              />
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            style={{ display: 'flex', gap: '12px' }}
          >
            <button
              style={{
                flex: 1,
                padding: '16px',
                borderRadius: '20px',
                border: 'none',
                background: 'linear-gradient(135deg, #A0E8AF 0%, #89C2D9 100%)',
                color: '#FFFFFF',
                fontSize: '15px',
                fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(137, 194, 217, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <Share2 size={18} />
              Share Summary
            </button>
            <button
              onClick={() => navigate('/add-activity')}
              style={{
                flex: 1,
                padding: '16px',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                background: 'rgba(255, 255, 255, 0.4)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                color: '#2B2D42',
                fontSize: '15px',
                fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <Plus size={18} />
              Log Another
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Padding */}
      <div style={{ height: '40px' }} />
    </motion.div>
  );
};

export default ActivityDetail;
