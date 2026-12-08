export interface ChallengeWeek {
  weekNumber: number;
  targetWorkouts: number;
}

export interface Challenge {
  id: string;
  name: string;
  durationDays: 30;
  startDate: string;
  endDate: string;
  currentWeek: number;
  weeks: ChallengeWeek[];
}