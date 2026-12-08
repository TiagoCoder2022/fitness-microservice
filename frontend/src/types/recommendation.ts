export interface Recommendation {
  id: string;
  activityId: string;
  recommendation: string;
  improvements: string[];
  suggestions: string[];
  safety: string[];
}