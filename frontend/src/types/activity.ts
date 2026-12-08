import type { LucideIcon } from 'lucide-react';

export interface Activity {
  id: string;
  type: string;
  duration: string;
  calories: number;
  date: string;
  icon: LucideIcon;
  color: string;
  backgroundColor: string;
}
