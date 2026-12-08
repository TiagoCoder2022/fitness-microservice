import type { Recommendation } from '@/types/recommendation';
import { api } from './api';

export const getActivityRecommendation = (activityId: string) =>
  api.get<Recommendation>(`/recommendations/activity/${activityId}`).then((r) => r.data);