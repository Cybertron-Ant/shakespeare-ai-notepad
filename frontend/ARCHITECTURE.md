# Feature-Based Architecture

This document outlines the feature-based architecture implemented for the Shakespeare AI Notepad application.

## Overview

The application follows a **feature-based architecture** where code is organized by business features rather than technical layers. This approach provides better maintainability, scalability, and developer experience.

## Directory Structure

```
frontend/src/
├── features/                    # Feature modules
│   ├── auth/                   # Authentication feature
│   │   ├── components/         # Auth-specific components
│   │   │   ├── SignInForm.tsx
│   │   │   ├── SignUpForm.tsx
│   │   │   ├── AuthGuard.tsx
│   │   │   └── index.ts
│   │   ├── hooks/              # Auth-specific hooks
│   │   │   └── useAuth.ts
│   │   ├── services/           # Auth API services
│   │   │   └── authService.ts
│   │   ├── types/              # Auth type definitions
│   │   │   └── index.ts
│   │   └── index.ts            # Feature barrel export
│   │
│   ├── notes/                  # Notes management feature
│   │   ├── components/
│   │   │   ├── NoteCard.tsx
│   │   │   ├── NoteEditor.tsx
│   │   │   ├── NotesList.tsx
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   │   ├── useNotes.ts
│   │   │   └── useNote.ts
│   │   ├── services/
│   │   │   └── notesService.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── ai/                     # AI features
│   │   ├── components/
│   │   │   ├── AIToolbar.tsx
│   │   │   ├── AISettings.tsx
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   │   └── useAI.ts
│   │   ├── services/
│   │   │   └── aiService.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── dashboard/              # Dashboard feature
│   │   ├── components/
│   │   │   ├── StatsCard.tsx
│   │   │   ├── ActivityChart.tsx
│   │   │   ├── WritingGoals.tsx
│   │   │   ├── RecentActivityFeed.tsx
│   │   │   ├── DashboardView.tsx
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   │   └── useDashboard.ts
│   │   ├── services/
│   │   │   └── dashboardService.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   └── index.ts                # All features barrel export
│
├── components/                 # Shared UI components
│   ├── ui/                     # Basic UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Toast.tsx
│   │   └── index.ts
│   ├── layout/                 # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Layout.tsx
│   │   └── index.ts
│   └── index.ts
│
├── stores/                     # Zustand state management
│   ├── authStore.ts           # Authentication state
│   ├── notesStore.ts          # Notes state
│   ├── uiStore.ts             # UI state (theme, modals, toasts)
│   ├── aiStore.ts             # AI features state
│   └── index.ts
│
├── lib/                        # Utilities and configurations
│   └── utils.ts               # Utility functions
│
├── types/                      # Global type definitions
│   └── index.ts
│
├── App.tsx                     # Main application component
├── main.tsx                    # Application entry point
└── index.css                   # Global styles
```

## Feature Structure

Each feature follows a consistent internal structure:

### Components (`/components`)
- Feature-specific React components
- Should be focused on the feature's domain
- Can import from shared components
- Export through `index.ts` for clean imports

### Hooks (`/hooks`)
- Custom React hooks for the feature
- Business logic and state management
- API integration and data fetching
- Reusable stateful logic

### Services (`/services`)
- API communication layer
- External service integrations
- Data transformation and validation
- Error handling

### Types (`/types`)
- TypeScript interfaces and types
- Feature-specific data models
- API request/response types
- Component prop types

### Utils (`/utils`)
- Feature-specific utility functions
- Data processing helpers
- Validation functions
- Constants and configurations

## Key Principles

### 1. Feature Independence
- Each feature is self-contained
- Minimal dependencies between features
- Clear public API through barrel exports
- Independent testing and development

### 2. Consistent Structure
- All features follow the same directory structure
- Predictable file organization
- Standardized naming conventions
- Clear separation of concerns

### 3. Shared Resources
- Common UI components in `/components`
- Global state management in `/stores`
- Shared utilities in `/lib`
- Global types in `/types`

### 4. Scalability
- Easy to add new features
- Simple to refactor existing features
- Clear boundaries and responsibilities
- Modular architecture

## State Management

The application uses **Zustand** for state management with feature-specific stores:

- **`authStore`**: User authentication and session management
- **`notesStore`**: Notes data, filtering, and selection
- **`uiStore`**: UI state, theme, modals, and toasts
- **`aiStore`**: AI settings, requests history, and usage stats

### Store Benefits
- Type-safe state management
- Persistence support for relevant data
- Minimal boilerplate
- Easy testing and debugging

## Import Strategy

### Feature Imports
```typescript
// Import entire feature
import { useAuth, SignInForm, AuthGuard } from '@/features/auth';

// Import specific components
import { NoteEditor } from '@/features/notes';
import { AIToolbar } from '@/features/ai';
```

### Shared Component Imports
```typescript
// Import shared components
import { Button, Modal, LoadingSpinner } from '@/components/ui';
import { Layout, Header } from '@/components/layout';
```

### Store Imports
```typescript
// Import stores
import { useAuthStore, useNotesStore, useUIStore } from '@/stores';
```

## Benefits

### 1. **Maintainability**
- Related code is co-located
- Easy to find and modify feature code
- Clear boundaries between features
- Reduced cognitive load

### 2. **Scalability**
- Easy to add new features
- Features can be developed independently
- Clear separation of concerns
- Modular architecture

### 3. **Developer Experience**
- Intuitive file organization
- Consistent patterns across features
- Easy onboarding for new developers
- Clear code ownership

### 4. **Testing**
- Features can be tested in isolation
- Clear test boundaries
- Easy to mock dependencies
- Focused test suites

### 5. **Reusability**
- Features can be extracted as packages
- Clear public APIs
- Minimal coupling
- Easy to share between projects

## Migration Guide

When adding new features:

1. Create the feature directory structure
2. Implement components, hooks, services, and types
3. Add barrel exports (`index.ts`)
4. Update the main features export
5. Add feature-specific store if needed
6. Update routing and navigation

When modifying existing features:
1. Keep changes within feature boundaries
2. Update types and interfaces as needed
3. Maintain backward compatibility
4. Update tests and documentation

## Best Practices

### 1. **File Naming**
- Use PascalCase for components: `NoteEditor.tsx`
- Use camelCase for hooks: `useAuth.ts`
- Use camelCase for services: `authService.ts`
- Use lowercase for directories: `components/`, `hooks/`

### 2. **Component Organization**
- One component per file
- Co-locate related components
- Use barrel exports for clean imports
- Keep components focused and small

### 3. **State Management**
- Use feature-specific stores
- Keep global state minimal
- Prefer local state when possible
- Use computed values for derived state

### 4. **Type Safety**
- Define interfaces for all data structures
- Use strict TypeScript configuration
- Export types from feature modules
- Avoid `any` types

### 5. **Error Handling**
- Implement error boundaries
- Use consistent error patterns
- Provide user-friendly error messages
- Log errors for debugging

This architecture provides a solid foundation for building scalable, maintainable React applications with clear separation of concerns and excellent developer experience.