import React, { useState } from 'react';
import { WritingGoal } from '../types';

interface WritingGoalsProps {
  goals: WritingGoal[];
  onCreateGoal?: (goal: Omit<WritingGoal, 'id' | 'current' | 'createdAt'>) => void;
  onUpdateGoal?: (id: string, updates: Partial<WritingGoal>) => void;
  onDeleteGoal?: (id: string) => void;
}

export const WritingGoals: React.FC<WritingGoalsProps> = ({
  goals,
  onCreateGoal,
  onUpdateGoal,
  onDeleteGoal,
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newGoal, setNewGoal] = useState({
    type: 'daily' as const,
    target: 500,
    unit: 'words' as const,
    isActive: true,
  });

  const handleCreateGoal = () => {
    onCreateGoal?.(newGoal);
    setNewGoal({
      type: 'daily',
      target: 500,
      unit: 'words',
      isActive: true,
    });
    setShowCreateForm(false);
  };

  const getProgressPercentage = (goal: WritingGoal) => {
    return Math.min((goal.current / goal.target) * 100, 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-gray-300';
  };

  const formatGoalText = (goal: WritingGoal) => {
    const unitText = goal.unit === 'words' ? 'words' : goal.unit === 'notes' ? 'notes' : 'minutes';
    return `${goal.target} ${unitText} ${goal.type}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Writing Goals</h3>
        <button
          onClick={() => setShowCreateForm(true)}
          className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
        >
          Add Goal
        </button>
      </div>

      {/* Create Goal Form */}
      {showCreateForm && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                value={newGoal.type}
                onChange={(e) => setNewGoal(prev => ({ ...prev, type: e.target.value as any }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unit
              </label>
              <select
                value={newGoal.unit}
                onChange={(e) => setNewGoal(prev => ({ ...prev, unit: e.target.value as any }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="words">Words</option>
                <option value="notes">Notes</option>
                <option value="minutes">Minutes</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target
            </label>
            <input
              type="number"
              value={newGoal.target}
              onChange={(e) => setNewGoal(prev => ({ ...prev, target: parseInt(e.target.value) || 0 }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleCreateGoal}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Create Goal
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {goals.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-medium">No writing goals set</p>
            <p className="text-sm">Create your first goal to track progress</p>
          </div>
        ) : (
          goals.map((goal) => {
            const percentage = getProgressPercentage(goal);
            const isCompleted = percentage >= 100;

            return (
              <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${goal.isActive ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className="font-medium text-gray-900">
                      {formatGoalText(goal)}
                    </span>
                    {isCompleted && (
                      <span className="text-green-600 text-sm">✓ Completed</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateGoal?.(goal.id, { isActive: !goal.isActive })}
                      className="text-gray-400 hover:text-gray-600"
                      title={goal.isActive ? 'Pause goal' : 'Resume goal'}
                    >
                      {goal.isActive ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9 5a9 9 0 1118 0 9 9 0 01-18 0z" />
                        </svg>
                      )}
                    </button>
                    <button
                      onClick={() => onDeleteGoal?.(goal.id)}
                      className="text-gray-400 hover:text-red-500"
                      title="Delete goal"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="mb-2">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>{goal.current} / {goal.target}</span>
                    <span>{Math.round(percentage)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                {goal.deadline && (
                  <div className="text-xs text-gray-500">
                    Deadline: {goal.deadline.toLocaleDateString()}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};