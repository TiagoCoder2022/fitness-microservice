import type { ActivityIntensity } from "@/types/ActivityIntensity";
import { api } from "./api";

export interface ActivityRequest {
  userId: string;
  type: string;
  duration: number;
  intensity?: ActivityIntensity;
  caloriesBurned?: number;
  startTime: string;
  additionalMetrics?: Record<string, unknown>;
}

export interface ActivityResponse extends Omit<
  ActivityRequest,
  "caloriesBurned"
> {
  id: string;
  caloriesBurned: number;
  caloriesSource?: "ESTIMATED" | "MANUAL";
  createdAt: string;
  updatedAt: string;
}

export interface CalorieEstimate {
  caloriesBurned: number;
  weightKg: number;
}

export const createActivity = (data: ActivityRequest) =>
  api.post<ActivityResponse>("/activities", data).then((r) => r.data);

export const getActivities = () =>
  api.get<ActivityResponse[]>("/activities").then((r) => r.data);

export const getActivity = (id: string) =>
  api.get<ActivityResponse>(`/activities/${id}`).then((r) => r.data);

export const estimateCalories = (
  type: string,
  duration: number,
  intensity: ActivityIntensity,
) =>
  api
    .get<CalorieEstimate>("/activities/estimate", {
      params: { type, duration, intensity },
    })
    .then((r) => r.data);
