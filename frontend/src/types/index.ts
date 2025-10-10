// Global types and interfaces

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface SearchParams {
  query: string;
  filters?: Record<string, any>;
}

export interface FileUpload {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
}

export interface AppConfig {
  apiUrl: string;
  geminiApiKey?: string;
  clerkPublishableKey?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  environment: 'development' | 'staging' | 'production';
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Event types
export interface AppEvent<T = any> {
  type: string;
  payload: T;
  timestamp: Date;
}

// Navigation types
export type AppRoute = 
  | '/'
  | '/dashboard'
  | '/notes'
  | '/notes/:id'
  | '/settings'
  | '/auth/signin'
  | '/auth/signup';

export interface NavigationItem {
  id: string;
  label: string;
  path: AppRoute;
  icon?: React.ReactNode;
  badge?: string | number;
  isActive?: boolean;
}