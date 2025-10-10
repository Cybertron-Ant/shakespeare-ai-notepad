// Features barrel exports - Main entry point for all features

// Authentication feature
export * from './auth';

// Notes management feature  
export * from './notes';

// AI features
export * from './ai';

// Dashboard feature
export * from './dashboard';

// Feature types for easier imports
export type {
  // Auth types
  User,
  AuthState,
  SignInCredentials,
  SignUpCredentials,
  AuthStatus,
} from './auth';

export type {
  // Notes types
  Note,
  CreateNoteData,
  UpdateNoteData,
  NotesFilter,
  NotesState,
  NoteStats,
} from './notes';

export type {
  // AI types
  AIRequest,
  AIFeatureType,
  AISuggestion,
  AISettings,
  TranslationRequest,
  GrammarSuggestion,
} from './ai';

export type {
  // Dashboard types
  DashboardStats,
  ActivityData,
  TagAnalytics,
  WritingGoal,
  RecentActivity,
  DashboardView,
  DashboardWidget,
} from './dashboard';