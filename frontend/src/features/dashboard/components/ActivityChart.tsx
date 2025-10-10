import React from 'react';
import { ActivityData } from '../types';

interface ActivityChartProps {
  data: ActivityData[];
  title?: string;
  height?: number;
}

export const ActivityChart: React.FC<ActivityChartProps> = ({
  data,
  title = 'Writing Activity',
  height = 200,
}) => {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-48 text-gray-500">
          <div className="text-center">
            <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p>No activity data available</p>
          </div>
        </div>
      </div>
    );
  }

  const maxWords = Math.max(...data.map(d => d.wordsWritten));
  const maxNotes = Math.max(...data.map(d => d.notesCreated));

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Notes</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Words</span>
          </div>
        </div>
      </div>

      <div className="relative" style={{ height }}>
        <div className="absolute inset-0 flex items-end justify-between space-x-1">
          {data.slice(-14).map((item, index) => {
            const noteHeight = maxNotes > 0 ? (item.notesCreated / maxNotes) * (height - 40) : 0;
            const wordHeight = maxWords > 0 ? (item.wordsWritten / maxWords) * (height - 40) : 0;
            const date = new Date(item.date);
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center group">
                <div className="relative flex items-end space-x-1 mb-2">
                  <div
                    className="bg-blue-500 rounded-t transition-all duration-200 group-hover:bg-blue-600"
                    style={{ 
                      height: Math.max(noteHeight, 2),
                      width: '8px',
                    }}
                    title={`${item.notesCreated} notes`}
                  />
                  <div
                    className="bg-green-500 rounded-t transition-all duration-200 group-hover:bg-green-600"
                    style={{ 
                      height: Math.max(wordHeight, 2),
                      width: '8px',
                    }}
                    title={`${item.wordsWritten} words`}
                  />
                </div>
                <div className="text-xs text-gray-500 text-center">
                  {date.getDate()}
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div>{date.toLocaleDateString()}</div>
                  <div>{item.notesCreated} notes, {item.wordsWritten} words</div>
                  <div>{item.timeSpent} minutes</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-gray-900">
            {data.reduce((sum, d) => sum + d.notesCreated, 0)}
          </div>
          <div className="text-sm text-gray-500">Total Notes</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">
            {data.reduce((sum, d) => sum + d.wordsWritten, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">Total Words</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.round(data.reduce((sum, d) => sum + d.timeSpent, 0) / 60)}h
          </div>
          <div className="text-sm text-gray-500">Time Spent</div>
        </div>
      </div>
    </div>
  );
};