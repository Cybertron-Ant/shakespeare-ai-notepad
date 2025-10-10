import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AIRequest, AISettings, AIUsageStats } from '../features/ai/types';

interface AIStore {
  // Settings
  settings: AISettings;
  
  // Requests history
  requests: AIRequest[];
  
  // Current processing
  isProcessing: boolean;
  currentRequest: AIRequest | null;
  
  // Usage stats
  usageStats: AIUsageStats | null;
  
  // Actions
  setSettings: (settings: Partial<AISettings>) => void;
  addRequest: (request: AIRequest) => void;
  updateRequest: (id: string, updates: Partial<AIRequest>) => void;
  setProcessing: (processing: boolean) => void;
  setCurrentRequest: (request: AIRequest | null) => void;
  setUsageStats: (stats: AIUsageStats) => void;
  clearRequests: () => void;
  
  // Computed
  getRecentRequests: (limit?: number) => AIRequest[];
  getRequestsByType: (type: string) => AIRequest[];
  getSuccessfulRequests: () => AIRequest[];
  getFailedRequests: () => AIRequest[];
}

export const useAIStore = create<AIStore>()(
  persist(
    (set, get) => ({
      // Initial state
      settings: {
        model: 'gemini-pro',
        temperature: 0.7,
        maxTokens: 1000,
        enableAutoSuggestions: true,
        enableGrammarCheck: true,
        preferredLanguage: 'en',
      },
      requests: [],
      isProcessing: false,
      currentRequest: null,
      usageStats: null,

      // Actions
      setSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      addRequest: (request) => set((state) => ({
        requests: [request, ...state.requests.slice(0, 99)] // Keep last 100 requests
      })),

      updateRequest: (id, updates) => set((state) => ({
        requests: state.requests.map(req => 
          req.id === id ? { ...req, ...updates } : req
        ),
        currentRequest: state.currentRequest?.id === id 
          ? { ...state.currentRequest, ...updates }
          : state.currentRequest
      })),

      setProcessing: (isProcessing) => set({ isProcessing }),

      setCurrentRequest: (currentRequest) => set({ currentRequest }),

      setUsageStats: (usageStats) => set({ usageStats }),

      clearRequests: () => set({ requests: [] }),

      // Computed getters
      getRecentRequests: (limit = 10) => {
        const { requests } = get();
        return requests
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, limit);
      },

      getRequestsByType: (type) => {
        const { requests } = get();
        return requests.filter(req => req.type === type);
      },

      getSuccessfulRequests: () => {
        const { requests } = get();
        return requests.filter(req => req.status === 'completed');
      },

      getFailedRequests: () => {
        const { requests } = get();
        return requests.filter(req => req.status === 'error');
      },
    }),
    {
      name: 'ai-storage',
      partialize: (state) => ({
        settings: state.settings,
        requests: state.requests.slice(0, 50), // Persist only last 50 requests
      }),
    }
  )
);