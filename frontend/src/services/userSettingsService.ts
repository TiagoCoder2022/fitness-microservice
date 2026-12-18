import { api } from "./api";

export interface UserSettings {
  weightKg: number;
  weightSet: boolean;
}

export const getSettings = () => 
  api.get<UserSettings>('/settings').then((r) => r.data);

export const updateWeight = (weightKg: number) =>
  api.put<UserSettings>('/settings', { weightKg }).then((r) => r.data);