import { api } from './api';

export interface ActivityRequest {
  userId: string;
  type: string;
  duration: number;
  caloriesBurned: number;
  startTime: string;
  additionalMetrics?: Record<string, unknown>;
}

export interface ActivityResponse extends ActivityRequest {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export const createActivity = (data: ActivityRequest) =>
  api.post<ActivityResponse>('/activities', data).then((r) => r.data);

export const getActivities = () =>
  api.get<ActivityResponse[]>('/activities').then((r) => r.data);

export const getActivity = (id: string) =>
  api.get<ActivityResponse>(`/activities/${id}`).then((r) => r.data);


