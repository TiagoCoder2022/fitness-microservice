import { api } from './api';

export interface HydrationSummary {
  date: string;
  consumedMl: number;
  goalMl: number;
}

export const getHydration = (date: string) => 
  api.get<HydrationSummary>('/hydration', { params: { date } }).then((r) => r.data);

export const addWater = (amountMl: number, consumedAt: string) => 
  api.post<HydrationSummary>('/hydration', { amountMl, consumedAt }).then((r) => r.data);