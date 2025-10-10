import { 
  DashboardStats, 
  ActivityData, 
  TagAnalytics, 
  WritingGoal, 
  RecentActivity,
  DashboardView,
  ChartData 
} from '../types';

class DashboardService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

  private getAuthHeaders() {
    const token = localStorage.getItem('auth_token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/stats`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard stats');
      }

      return await response.json();
    } catch (error) {
      console.error('Get dashboard stats error:', error);
      // Return mock data for development
      return {
        totalNotes: 42,
        totalWords: 12580,
        notesThisWeek: 7,
        wordsThisWeek: 2340,
        averageWordsPerNote: 299,
        totalReadingTime: 63,
        favoriteNotes: 8,
        archivedNotes: 5,
        mostProductiveDay: 'Tuesday',
        writingStreak: 5,
      };
    }
  }

  async getActivityData(period: 'week' | 'month' | 'year' = 'month'): Promise<ActivityData[]> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/activity?period=${period}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch activity data');
      }

      const data = await response.json();
      return data.map((item: any) => ({
        ...item,
        date: new Date(item.date).toISOString().split('T')[0],
      }));
    } catch (error) {
      console.error('Get activity data error:', error);
      // Return mock data for development
      const mockData: ActivityData[] = [];
      const today = new Date();
      for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        mockData.push({
          date: date.toISOString().split('T')[0],
          notesCreated: Math.floor(Math.random() * 5),
          wordsWritten: Math.floor(Math.random() * 1000),
          timeSpent: Math.floor(Math.random() * 120),
        });
      }
      return mockData;
    }
  }

  async getTagAnalytics(): Promise<TagAnalytics[]> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/tags`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch tag analytics');
      }

      return await response.json();
    } catch (error) {
      console.error('Get tag analytics error:', error);
      // Return mock data for development
      return [
        { tag: 'work', count: 15, percentage: 35.7, trend: 'up' },
        { tag: 'personal', count: 12, percentage: 28.6, trend: 'stable' },
        { tag: 'ideas', count: 8, percentage: 19.0, trend: 'up' },
        { tag: 'research', count: 5, percentage: 11.9, trend: 'down' },
        { tag: 'todo', count: 2, percentage: 4.8, trend: 'stable' },
      ];
    }
  }

  async getWritingGoals(): Promise<WritingGoal[]> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/goals`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch writing goals');
      }

      const goals = await response.json();
      return goals.map((goal: any) => ({
        ...goal,
        createdAt: new Date(goal.createdAt),
        deadline: goal.deadline ? new Date(goal.deadline) : undefined,
      }));
    } catch (error) {
      console.error('Get writing goals error:', error);
      // Return mock data for development
      return [
        {
          id: '1',
          type: 'daily',
          target: 500,
          unit: 'words',
          current: 340,
          isActive: true,
          createdAt: new Date(),
        },
        {
          id: '2',
          type: 'weekly',
          target: 5,
          unit: 'notes',
          current: 3,
          isActive: true,
          createdAt: new Date(),
        },
      ];
    }
  }

  async createWritingGoal(goal: Omit<WritingGoal, 'id' | 'current' | 'createdAt'>): Promise<WritingGoal> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/goals`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(goal),
      });

      if (!response.ok) {
        throw new Error('Failed to create writing goal');
      }

      const newGoal = await response.json();
      return {
        ...newGoal,
        createdAt: new Date(newGoal.createdAt),
        deadline: newGoal.deadline ? new Date(newGoal.deadline) : undefined,
      };
    } catch (error) {
      console.error('Create writing goal error:', error);
      throw error;
    }
  }

  async updateWritingGoal(id: string, updates: Partial<WritingGoal>): Promise<WritingGoal> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/goals/${id}`, {
        method: 'PATCH',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Failed to update writing goal');
      }

      const updatedGoal = await response.json();
      return {
        ...updatedGoal,
        createdAt: new Date(updatedGoal.createdAt),
        deadline: updatedGoal.deadline ? new Date(updatedGoal.deadline) : undefined,
      };
    } catch (error) {
      console.error('Update writing goal error:', error);
      throw error;
    }
  }

  async deleteWritingGoal(id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/goals/${id}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to delete writing goal');
      }
    } catch (error) {
      console.error('Delete writing goal error:', error);
      throw error;
    }
  }

  async getRecentActivity(limit: number = 10): Promise<RecentActivity[]> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/activity/recent?limit=${limit}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch recent activity');
      }

      const activities = await response.json();
      return activities.map((activity: any) => ({
        ...activity,
        timestamp: new Date(activity.timestamp),
      }));
    } catch (error) {
      console.error('Get recent activity error:', error);
      // Return mock data for development
      return [
        {
          id: '1',
          type: 'note_created',
          description: 'Created "Meeting Notes - Q4 Planning"',
          timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        },
        {
          id: '2',
          type: 'ai_used',
          description: 'Used AI to summarize research document',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        },
        {
          id: '3',
          type: 'note_updated',
          description: 'Updated "Project Ideas" with new concepts',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
        },
      ];
    }
  }

  async getDashboardViews(): Promise<DashboardView[]> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/views`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard views');
      }

      const views = await response.json();
      return views.map((view: any) => ({
        ...view,
        createdAt: new Date(view.createdAt),
        updatedAt: new Date(view.updatedAt),
      }));
    } catch (error) {
      console.error('Get dashboard views error:', error);
      return [];
    }
  }

  async saveDashboardView(view: Omit<DashboardView, 'id' | 'createdAt' | 'updatedAt'>): Promise<DashboardView> {
    try {
      const response = await fetch(`${this.baseUrl}/dashboard/views`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(view),
      });

      if (!response.ok) {
        throw new Error('Failed to save dashboard view');
      }

      const savedView = await response.json();
      return {
        ...savedView,
        createdAt: new Date(savedView.createdAt),
        updatedAt: new Date(savedView.updatedAt),
      };
    } catch (error) {
      console.error('Save dashboard view error:', error);
      throw error;
    }
  }

  // Utility methods for chart data
  generateActivityChartData(activityData: ActivityData[]): ChartData {
    return {
      labels: activityData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
      }),
      datasets: [
        {
          label: 'Notes Created',
          data: activityData.map(d => d.notesCreated),
          backgroundColor: 'rgba(59, 130, 246, 0.5)',
          borderColor: 'rgb(59, 130, 246)',
          borderWidth: 2,
        },
        {
          label: 'Words Written',
          data: activityData.map(d => d.wordsWritten),
          backgroundColor: 'rgba(16, 185, 129, 0.5)',
          borderColor: 'rgb(16, 185, 129)',
          borderWidth: 2,
        },
      ],
    };
  }

  generateTagsChartData(tagAnalytics: TagAnalytics[]): ChartData {
    const colors = [
      'rgba(59, 130, 246, 0.8)',
      'rgba(16, 185, 129, 0.8)',
      'rgba(245, 158, 11, 0.8)',
      'rgba(239, 68, 68, 0.8)',
      'rgba(139, 92, 246, 0.8)',
    ];

    return {
      labels: tagAnalytics.map(t => `#${t.tag}`),
      datasets: [
        {
          label: 'Tag Usage',
          data: tagAnalytics.map(t => t.count),
          backgroundColor: colors.slice(0, tagAnalytics.length),
        },
      ],
    };
  }
}

export const dashboardService = new DashboardService();