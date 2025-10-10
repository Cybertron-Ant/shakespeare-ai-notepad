export interface AIRequest {
  id: string;
  type: AIFeatureType;
  input: string;
  output?: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  createdAt: Date;
  completedAt?: Date;
  error?: string;
}

export type AIFeatureType = 
  | 'summarize'
  | 'expand'
  | 'rewrite_professional'
  | 'rewrite_casual'
  | 'rewrite_concise'
  | 'generate_tags'
  | 'grammar_check'
  | 'translate'
  | 'generate_title'
  | 'continue_writing';

export interface AISuggestion {
  id: string;
  type: AIFeatureType;
  title: string;
  description: string;
  icon: string;
  isAvailable: boolean;
  requiresSelection?: boolean;
}

export interface AISettings {
  model: 'gemini-pro' | 'gemini-pro-vision';
  temperature: number;
  maxTokens: number;
  enableAutoSuggestions: boolean;
  enableGrammarCheck: boolean;
  preferredLanguage: string;
}

export interface AIUsageStats {
  totalRequests: number;
  requestsThisMonth: number;
  favoriteFeatures: Array<{ type: AIFeatureType; count: number }>;
  averageResponseTime: number;
  tokensUsed: number;
}

export interface TranslationRequest {
  text: string;
  fromLanguage: string;
  toLanguage: string;
}

export interface GrammarSuggestion {
  original: string;
  suggestion: string;
  reason: string;
  position: { start: number; end: number };
  type: 'grammar' | 'spelling' | 'style' | 'punctuation';
}