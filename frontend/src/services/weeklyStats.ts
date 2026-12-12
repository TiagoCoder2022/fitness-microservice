import type { ActivityResponse } from '@/services/activityService';

export interface DayStat {
  label: string;
  date: Date;
  minutes: number;
  calories: number;
  count: number;
  isToday: boolean;
}

export interface WeeklyStats {
  days: DayStat[];
  totalMinutes: number;
  totalCalories: number;
  totalWorkouts: number;
  previousMinutes: number;
  changePct: number | null;
}

const LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const dayIndex = (d: Date) => (d.getDay() + 6) % 7;

const startOfWeek = (d: Date) => {
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  start.setDate(start.getDate() - dayIndex(start));
  return start;
};

const addDays = (d: Date, n: number) => {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

export function computeWeeklyStats(
  activities: ActivityResponse[],
  now: Date = new Date(),
): WeeklyStats {
  const weekStart = startOfWeek(now);
  const nextWeekStart = addDays(weekStart, 7);
  const prevWeekStart = addDays(weekStart, -7);

  const days: DayStat[] = LABELS.map((label, i) => {
    const date = addDays(weekStart, i);
    return {
      label,
      date,
      minutes: 0,
      calories: 0,
      count: 0,
      isToday: date.toDateString() === now.toDateString(),
    };
  });

  let previousMinutes = 0;

  for (const a of activities) {    
    const start = new Date(a.startTime);

    if (start >= weekStart && start < nextWeekStart) {
      const day = days[dayIndex(start)];
      day.minutes += a.duration;
      day.calories += a.caloriesBurned;
      day.count += 1;
    } else if (start >= prevWeekStart && start < weekStart) {
      previousMinutes += a.duration;
    }
  }

  const totalMinutes = days.reduce((sum, d) => sum + d.minutes, 0);
  const totalCalories = days.reduce((sum, d) => sum + d.calories, 0);
  const totalWorkouts = days.reduce((sum, d) => sum + d.count, 0);

  const changePct =
    previousMinutes > 0
      ? Math.round(((totalMinutes - previousMinutes) / previousMinutes) * 100)
      : null;

  return { days, totalMinutes, totalCalories, totalWorkouts, previousMinutes, changePct };
}