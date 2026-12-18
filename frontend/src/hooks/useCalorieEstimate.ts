import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { estimateCalories } from '@/services/activityService';
import type { ActivityIntensity } from '@/types/ActivityIntensity';

interface Result {
  key: string;
  calories: number | null;
  weightKg: number | null;
}

export function useCalorieEstimate(
  type: string | null,
  duration: number,
  intensity: ActivityIntensity,
  enabled = true,
) {
  const token = useAppSelector((state) => state.auth.token);
  const [result, setResult] = useState<Result | null>(null);

  const valid = enabled && !!token && !!type && duration > 0;
  const key = `${type}:${duration}:${intensity}`;

  useEffect(() => {
    if (!valid) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const data = await estimateCalories(type!.toUpperCase(), duration, intensity);
        if (!cancelled) setResult({ key, calories: data.caloriesBurned, weightKg: data.weightKg });
      } catch {
        if (!cancelled) setResult({ key, calories: null, weightKg: null });
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [valid, key, type, duration, intensity]);

  const ready = valid && result?.key === key;
  return {
    calories: ready ? result!.calories : null,
    weightKg: ready ? result!.weightKg : null,
    loading: valid && !ready,
  };
}