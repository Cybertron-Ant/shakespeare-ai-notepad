import React from 'react';
import { StatsCard } from './StatsCard';
import { ActivityChart } from './ActivityChart';
import { WritingGoals } from './WritingGoals';
import { RecentActivityFeed } from './RecentActivityFeed';
import { useDashboard } from '../hooks/useDashboard';

export const DashboardView: React.FC = () => {
  const {
    stats,
    activityData,
    writingGoals,
    recentActivity,
    isLoading,
    error,
    createWritingGoal,
    updateWritingGoal,
    deleteWritingGoal,
    refreshData,
  } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to load dashboard</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's your writing overview.</p>
          </div>
          <button
            onClick={refreshData}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Notes"
            value={stats.totalNotes}
            change={{
              value: Math.round(((stats.notesThisWeek / (stats.totalNotes - stats.notesThisWeek)) * 100)),
              type: 'increase',
              period: 'last week',
            }}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
            color="blue"
          />
          <StatsCard
            title="Total Words"
            value={stats.totalWords.toLocaleString()}
            change={{
              value: Math.round(((stats.wordsThisWeek / (stats.totalWords - stats.wordsThisWeek)) * 100)),
              type: 'increase',
              period: 'last week',
            }}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            }
            color="green"
          />
          <StatsCard
            title="Reading Time"
            value={`${stats.totalReadingTime}m`}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            color="yellow"
          />
          <StatsCard
            title="Writing Streak"
            value={`${stats.writingStreak} days`}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            color="purple"
          />
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Chart - Takes 2 columns */}
        <div className="lg:col-span-2">
          <ActivityChart data={activityData} />
        </div>

        {/* Writing Goals */}
        <div>
          <WritingGoals
            goals={writingGoals}
            onCreateGoal={createWritingGoal}
            onUpdateGoal={updateWritingGoal}
            onDeleteGoal={deleteWritingGoal}
          />
        </div>

        {/* Recent Activity - Full width */}
        <div className="lg:col-span-3">
          <RecentActivityFeed activities={recentActivity} limit={8} />
        </div>
      </div>
    </div>
  );
};