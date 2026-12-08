export interface WeeklyGoal {
  targetWorkouts: number;
  completedWorkouts: number;
  weekStartDate: string;
  weekEndDate: string;
  source: 'PERSONAL' | 'CHALLENGE';
}