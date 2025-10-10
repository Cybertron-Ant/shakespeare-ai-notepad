import { useState, useEffect, useCallback } from 'react';
import { 
  DashboardStats, 
  ActivityData, 
  TagAnalytics, 
  WritingGoal, 
  RecentActivity 
} from '../types';
import { dashboardService } from '../services/dashboardService';

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activityData, setActivityData] = useState<ActivityData[]>([]);
  const [tagAnalytics, setTagAnalytics] = useState<TagAnalytics[]>([]);
  const [writingGoals, setWritingGoals] = useState<WritingGoal[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboardData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [
        statsData,
        activityDataResult,
        tagAnalyticsResult,
        writingGoalsResult,
        recentActivityResult,
      ] = await Promise.all([
        dashboardService.getDashboardStats(),
        dashboardService.getActivityData('month'),
        dashboardService.getTagAnalytics(),
        dashboardService.getWritingGoals(),
        dashboardService.getRecentActivity(10),
      ]);

      setStats(statsData);
      setActivityData(activityDataResult);
      setTagAnalytics(tagAnalyticsResult);
      setWritingGoals(writingGoalsResult);
      setRecentActivity(recentActivityResult);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const createWritingGoal = async (goal: Omit<WritingGoal, 'id' | 'current' | 'createdAt'>): Promise<WritingGoal> => {
    try {
      const newGoal = await dashboardService.createWritingGoal(goal);
      setWritingGoals(prev => [...prev, newGoal]);
      return newGoal;
    } catch (err: any) {
      setError(err.message || 'Failed to create writing goal');
      throw err;
    }
  };

  const updateWritingGoal = async (id: string, updates: Partial<WritingGoal>): Promise<WritingGoal> => {
    try {
      const updatedGoal = await dashboardService.updateWritingGoal(id, updates);
      setWritingGoals(prev => prev.map(goal => goal.id === id ? updatedGoal : goal));
      return updatedGoal;
    } catch (err: any) {
      setError(err.message || 'Failed to update writing goal');
      throw err;
    }
  };

  const deleteWritingGoal = async (id: string): Promise<void> => {
    try {
      await dashboardService.deleteWritingGoal(id);
      setWritingGoals(prev => prev.filter(goal => goal.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete writing goal');
      throw err;
    }
  };

  const refreshData = () => {
    loadDashboardData();
  };

  const getActivityChartData = () => {
    return dashboardService.generateActivityChartData(activityData);
  };

  const getTagsChartData = () => {
    return dashboardService.generateTagsChartData(tagAnalytics);
  };

  return {
    stats,
    activityData,
    tagAnalytics,
    writingGoals,
    recentActivity,
    isLoading,
    error,
    createWritingGoal,
    updateWritingGoal,
    deleteWritingGoal,
    refreshData,
    getActivityChartData,
    getTagsChartData,
  };
};