export interface DashboardStats {
  totalNotes: number;
  totalWords: number;
  notesThisWeek: number;
  wordsThisWeek: number;
  averageWordsPerNote: number;
  totalReadingTime: number;
  favoriteNotes: number;
  archivedNotes: number;
  mostProductiveDay: string;
  writingStreak: number;
}

export interface ActivityData {
  date: string;
  notesCreated: number;
  wordsWritten: number;
  timeSpent: number; // in minutes
}

export interface TagAnalytics {
  tag: string;
  count: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

export interface WritingGoal {
  id: string;
  type: 'daily' | 'weekly' | 'monthly';
  target: number;
  unit: 'notes' | 'words' | 'minutes';
  current: number;
  isActive: boolean;
  createdAt: Date;
  deadline?: Date;
}

export interface RecentActivity {
  id: string;
  type: 'note_created' | 'note_updated' | 'note_deleted' | 'ai_used' | 'goal_achieved';
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface DashboardView {
  id: string;
  name: string;
  layout: DashboardWidget[];
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardWidget {
  id: string;
  type: 'stats' | 'chart' | 'recent_notes' | 'goals' | 'activity' | 'tags' | 'ai_usage';
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  config?: Record<string, any>;
  isVisible: boolean;
}

export interface ChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
  }>;
}