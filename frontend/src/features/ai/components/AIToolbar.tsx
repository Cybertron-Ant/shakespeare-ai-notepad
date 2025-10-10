import React, { useState } from 'react';
import { AISuggestion, AIFeatureType } from '../types';
import { useAI } from '../hooks/useAI';

interface AIToolbarProps {
  selectedText?: string;
  onApplyResult?: (result: string, type: AIFeatureType) => void;
  onInsertResult?: (result: string, type: AIFeatureType) => void;
}

export const AIToolbar: React.FC<AIToolbarProps> = ({
  selectedText = '',
  onApplyResult,
  onInsertResult,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeFeature, setActiveFeature] = useState<AIFeatureType | null>(null);
  const { 
    isProcessing, 
    error, 
    lastResult,
    summarize, 
    expand, 
    rewrite, 
    generateTags, 
    generateTitle,
    continueWriting,
    clearError 
  } = useAI();

  const suggestions: AISuggestion[] = [
    {
      id: 'summarize',
      type: 'summarize',
      title: 'Summarize',
      description: 'Create a concise summary',
      icon: '📝',
      isAvailable: selectedText.length > 100,
      requiresSelection: true,
    },
    {
      id: 'expand',
      type: 'expand',
      title: 'Expand',
      description: 'Add more details',
      icon: '🔍',
      isAvailable: selectedText.length > 10,
      requiresSelection: true,
    },
    {
      id: 'rewrite_professional',
      type: 'rewrite_professional',
      title: 'Professional',
      description: 'Make it more formal',
      icon: '💼',
      isAvailable: selectedText.length > 10,
      requiresSelection: true,
    },
    {
      id: 'rewrite_casual',
      type: 'rewrite_casual',
      title: 'Casual',
      description: 'Make it more friendly',
      icon: '😊',
      isAvailable: selectedText.length > 10,
      requiresSelection: true,
    },
    {
      id: 'rewrite_concise',
      type: 'rewrite_concise',
      title: 'Concise',
      description: 'Make it shorter',
      icon: '✂️',
      isAvailable: selectedText.length > 20,
      requiresSelection: true,
    },
    {
      id: 'generate_tags',
      type: 'generate_tags',
      title: 'Generate Tags',
      description: 'Auto-generate tags',
      icon: '🏷️',
      isAvailable: selectedText.length > 50,
      requiresSelection: true,
    },
    {
      id: 'generate_title',
      type: 'generate_title',
      title: 'Generate Title',
      description: 'Create a title',
      icon: '📋',
      isAvailable: selectedText.length > 50,
      requiresSelection: true,
    },
    {
      id: 'continue_writing',
      type: 'continue_writing',
      title: 'Continue',
      description: 'Continue writing',
      icon: '✍️',
      isAvailable: selectedText.length > 20,
      requiresSelection: true,
    },
  ];

  const handleFeatureClick = async (suggestion: AISuggestion) => {
    if (!suggestion.isAvailable || isProcessing) return;
    
    if (suggestion.requiresSelection && !selectedText.trim()) {
      alert('Please select some text first');
      return;
    }

    setActiveFeature(suggestion.type);
    clearError();

    try {
      let result = '';

      switch (suggestion.type) {
        case 'summarize':
          result = await summarize(selectedText);
          break;
        case 'expand':
          result = await expand(selectedText);
          break;
        case 'rewrite_professional':
          result = await rewrite(selectedText, 'professional');
          break;
        case 'rewrite_casual':
          result = await rewrite(selectedText, 'casual');
          break;
        case 'rewrite_concise':
          result = await rewrite(selectedText, 'concise');
          break;
        case 'generate_tags':
          const tags = await generateTags(selectedText);
          result = tags.join(', ');
          break;
        case 'generate_title':
          result = await generateTitle(selectedText);
          break;
        case 'continue_writing':
          result = await continueWriting(selectedText);
          break;
        default:
          throw new Error('Unknown AI feature');
      }

      // Auto-apply certain results
      if (['generate_title', 'generate_tags'].includes(suggestion.type)) {
        onApplyResult?.(result, suggestion.type);
      }
    } catch (err) {
      console.error('AI feature error:', err);
    } finally {
      setActiveFeature(null);
    }
  };

  const handleApplyResult = () => {
    if (lastResult && activeFeature) {
      onApplyResult?.(lastResult, activeFeature);
    }
  };

  const handleInsertResult = () => {
    if (lastResult && activeFeature) {
      onInsertResult?.(lastResult, activeFeature);
    }
  };

  const availableSuggestions = suggestions.filter(s => s.isAvailable);

  return (
    <div className="relative">
      {/* AI Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          inline-flex items-center px-3 py-2 text-sm font-medium rounded-md
          ${isExpanded ? 'bg-blue-100 text-blue-700' : 'bg-white text-gray-700 hover:bg-gray-50'}
          border border-gray-300 shadow-sm transition-colors
        `}
        disabled={isProcessing}
      >
        <span className="mr-2">🤖</span>
        AI Assistant
        {isProcessing && (
          <span className="ml-2 animate-spin">⚡</span>
        )}
      </button>

      {/* AI Toolbar */}
      {isExpanded && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">AI Tools</h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {selectedText && (
              <div className="mb-3 p-2 bg-gray-50 rounded text-xs text-gray-600">
                Selected: "{selectedText.substring(0, 50)}{selectedText.length > 50 ? '...' : ''}"
              </div>
            )}

            {error && (
              <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600">
                {error}
              </div>
            )}

            {lastResult && (
              <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded">
                <div className="text-sm text-green-800 mb-2">AI Result:</div>
                <div className="text-sm text-gray-700 mb-3 max-h-32 overflow-y-auto">
                  {lastResult}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleApplyResult}
                    className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
                  >
                    Replace
                  </button>
                  <button
                    onClick={handleInsertResult}
                    className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                  >
                    Insert
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {availableSuggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  onClick={() => handleFeatureClick(suggestion)}
                  disabled={isProcessing || (suggestion.requiresSelection && !selectedText)}
                  className={`
                    p-3 text-left rounded-lg border transition-colors
                    ${isProcessing && activeFeature === suggestion.type
                      ? 'bg-blue-50 border-blue-200'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                    }
                    disabled:opacity-50 disabled:cursor-not-allowed
                  `}
                >
                  <div className="flex items-center mb-1">
                    <span className="text-lg mr-2">{suggestion.icon}</span>
                    <span className="text-sm font-medium text-gray-900">
                      {suggestion.title}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {suggestion.description}
                  </p>
                  {isProcessing && activeFeature === suggestion.type && (
                    <div className="mt-2 text-xs text-blue-600">
                      Processing...
                    </div>
                  )}
                </button>
              ))}
            </div>

            {availableSuggestions.length === 0 && (
              <div className="text-center text-gray-500 py-4">
                <p className="text-sm">Select some text to see AI suggestions</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};