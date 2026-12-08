export interface ActivityRequest {
  userId: string;
  type: string;
  duration: number;
  caloriesBurned: number;
  startTime: string;
  additionalMetrics?: Record<string, unknown>;
}