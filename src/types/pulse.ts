export type ViewRole = 'both' | 'instructor' | 'student';
export type ThemeMode = 'dark' | 'light';

export interface TopicState {
  id: number;
  title: string;
  active_students: number;
  confusion_count: number;
  confusion_percent: number;
  alert: boolean;
}

export interface DoubtItem {
  id: number;
  topic_id: number;
  question: string;
  upvotes: number;
  resolved: boolean;
}

export interface ClassroomState {
  topic: TopicState;
  doubts: DoubtItem[];
}