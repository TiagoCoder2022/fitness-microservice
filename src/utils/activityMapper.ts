import { Footprints, Bike, Waves, Heart, Zap, Timer, Activity as ActivityIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Activity } from '@/types/activity';
import type { ActivityResponse } from '@/services/activityService';

const typeStyles: Record<string, { label: string; icon: LucideIcon; color: string }> = {
  RUNNING: { label: 'Running', icon: Footprints, color: '#52B788' },
  CYCLING: { label: 'Cycling', icon: Bike, color: '#4CC9F0' },
  SWIMMING: { label: 'Swimming', icon: Waves, color: '#FF9100' },
  YOGA: { label: 'Yoga', icon: Heart, color: '#C77DFF' },
  HIIT: { label: 'HIIT', icon: Zap, color: '#FF6B6B' },
  WALKING: { label: 'Walking', icon: Timer, color: '#89C2D9' },
};

const fallbackStyle = { label: '', icon: ActivityIcon, color: '#6C757D' };

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const toActivityItem = (a: ActivityResponse): Activity => {
  const style = typeStyles[a.type] ?? fallbackStyle;

  return {
    id: a.id,
    type: style.label || a.type,
    duration: `${a.duration} min`,
    calories: a.caloriesBurned,
    date: formatDate(a.startTime),
    icon: style.icon,
    color: style.color,
    backgroundColor: `${style.color}26`, // mesma cor com ~15% de opacidade
  };
};

export const getTypeStyle = (type: string) =>
  typeStyles[type] ?? { ...fallbackStyle, label: type };