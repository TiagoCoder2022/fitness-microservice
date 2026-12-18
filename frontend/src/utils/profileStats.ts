import type { ActivityResponse } from "@/services/activityService";

export interface ProfileStats {
  totalWorkouts: number;
  totalCalories: number;
  streak: number;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export function computeProfileStats(
  activities: ActivityResponse[],
  now: Date = new Date(),
): ProfileStats {
  const days = new Set(activities.map((a) => dayKey(new Date(a.startTime))));
  const totalCalories = activities.reduce((sum, a) => sum + a.caloriesBurned, 0);

  // sequência de dias consecutivos com treino; se hoje ainda não teve, começa de ontem
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { totalWorkouts: activities.length, totalCalories, streak };
}