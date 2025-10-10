

```markdown
# Code Documentation Standards

## Overview
This document defines the code documentation standards, commenting conventions, and architectural documentation practices for the Intelligent Notepad application. Consistent documentation ensures maintainability, onboarding efficiency, and code quality.

## 1. Code Commenting Standards

### 1.1. TypeScript/JavaScript Documentation

#### JSDoc for Functions and Components
```typescript
/**
 * Creates a new note with AI-generated metadata and initial content
 * @param {CreateNoteInput} input - The note creation parameters
 * @param {string} input.title - Optional note title
 * @param {string} input.content - Initial note content
 * @param {string[]} input.tags - Array of tag IDs to associate
 * @returns {Promise<Note>} The newly created note object
 * @throws {AuthenticationError} When user is not authenticated
 * @throws {ValidationError} When input fails schema validation
 * @example
 * const note = await createNote({
 *   title: "Meeting Notes",
 *   content: "Discussion about Q3 goals...",
 *   tags: ["tag-uuid-1", "tag-uuid-2"]
 * });
 */
export const createNote = async (input: CreateNoteInput): Promise<Note> => {
  // Implementation
};
```

Complex Logic Inline Comments

```typescript
// Calculate AI cost based on word count and complexity
// Using tiered pricing: first 1000 words free, then $0.01 per 100 words
const calculateAICost = (wordCount: number, complexity: AIContext): number => {
  const baseCost = 0.02; // Base cost per request
  const wordCost = Math.max(0, wordCount - 1000) * 0.0001;
  const complexityMultiplier = COMPLEXITY_MULTIPLIERS[complexity];
  
  return baseCost + (wordCost * complexityMultiplier);
};
```

1.2. React Component Documentation

Component Props Interface

```typescript
interface NoteEditorProps {
  /**
   * The initial note data to display in the editor
   * If undefined, creates a new note
   */
  initialNote?: Note;
  
  /**
   * Callback fired when note is successfully saved
   * @param note - The updated note object
   */
  onSave?: (note: Note) => void;
  
  /**
   * Whether the editor should auto-save changes
   * @default true
   */
  autoSave?: boolean;
  
  /**
   * CSS class name for styling the editor container
   */
  className?: string;
}
```

Component Documentation

```typescript
/**
 * A rich text editor component with AI integration and real-time collaboration
 * 
 * @features
 * - Real-time autosave with debouncing
 * - AI-powered writing assistance
 * - Markdown and rich text support
 * - Offline capability with sync queue
 * - Collaborative editing (future)
 * 
 * @usage
 * ```tsx
 * <NoteEditor
 *   initialNote={selectedNote}
 *   onSave={handleNoteSave}
 *   autoSave={true}
 * />
```

· 
· @dependencies
· · React Hook Form for state management
· · Tiptap for rich text editing
· · Framer Motion for animations
· · React Query for data synchronization
    */
    export const NoteEditor:React.FC<NoteEditorProps> = ({
    initialNote,
    onSave,
    autoSave = true,
    className
    })=> {
    // Component implementation
    };

```

## 2. Architecture Documentation

### 2.1. Feature-First Architecture Structure
```

src/
├──features/                    # Feature-based modules
│├── auth/                   # Authentication feature
││   ├── components/         # Auth-related components
││   │   ├── LoginForm.tsx
││   │   └── UserProfile.tsx
││   ├── hooks/              # Auth-specific hooks
││   │   ├── useAuth.ts      # Main auth hook
││   │   └── useUser.ts      # User data hook
││   ├── types/              # Auth type definitions
││   │   └── index.ts
││   └── index.ts            # Feature barrel export
│├── notes/                  # Notes management feature
││   ├── components/
││   ├── hooks/
││   ├── types/
││   └── utils/              # Note-specific utilities
│└── ai/                     # AI features module
├──components/                 # Shared UI components
│├── ui/                     # Shadcn/ui components
││   ├── Button.tsx
││   └── Dialog.tsx
│└── layout/                 # Layout components
│├── Header.tsx
│└── Sidebar.tsx
├──lib/                        # Utilities and configurations
│├── supabase.ts             # Supabase client configuration
│├── utils.ts                # General utilities
│└── constants.ts            # App constants
├──stores/                     # Zustand stores
│├── ui-store.ts
│└── auth-store.ts
└──types/                      # Global TypeScript types
├── database.types.ts       # Generated Supabase types
└── index.ts

```

### 2.2. Domain-Driven Design Implementation

#### Domain Models Documentation
```typescript
/**
 * Core Note Domain Model
 * 
 * @domain Note
 * @responsibility
 * - Manage note content and metadata
 * - Handle AI-generated enhancements
 * - Coordinate with Tags domain
 * - Enforce business rules (word limits, content validation)
 * 
 * @collaborators
 * - Tag: Many-to-many relationship
 * - User: Ownership relationship
 * - AI Service: Enhancement relationship
 */
interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  summary: string; // AI-generated
  status: 'draft' | 'active' | 'archived';
  wordCount: number;
  aiMetadata: AIMetadata;
  tags: Tag[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * AI Metadata Value Object
 * 
 * @valueObject AIMetadata
 * @purpose Store AI-generated insights and processing history
 */
interface AIMetadata {
  sentiment?: 'positive' | 'negative' | 'neutral';
  keyTopics: string[];
  readabilityScore: number;
  processingHistory: AIProcessingEvent[];
  estimatedCost: number;
}
```

3. API Documentation

3.1. Supabase Edge Functions API

Function: process-note-with-ai

```typescript
/**
 * @function process-note-with-ai
 * @description Processes a note with AI capabilities using Gemini API
 * 
 * @endpoint POST /functions/v1/process-note-with-ai
 * @authentication Required (JWT via Clerk -> Supabase)
 * 
 * @request
 * {
 *   "noteId": "uuid",
 *   "action": "summarize" | "generate" | "rewrite" | "extract-tags",
 *   "parameters": {
 *     "tone"?: "professional" | "casual" | "concise",
 *     "prompt"?: "custom user prompt",
 *     "targetLength"?: "short" | "medium" | "long"
 *   }
 * }
 * 
 * @response
 * {
 *   "success": boolean,
 *   "data": {
 *     "content": "AI-generated content",
 *     "metadata": {
 *       "processingTime": number,
 *       "modelUsed": string,
 *       "cost": number
 *     }
 *   },
 *   "error"?: string
 * }
 * 
 * @errors
 * - 400: Invalid input parameters
 * - 401: Unauthorized access
 * - 429: Rate limit exceeded
 * - 500: AI service unavailable
 */
```

3.2. Database Schema Documentation

Table: notes

```sql
/**
 * @table notes
 * @description Core notes table storing user content with AI enhancements
 * 
 * @indexes
 * - idx_notes_user_id: For user-specific queries
 * - idx_notes_created_at: For chronological sorting
 * - idx_notes_ai_metadata: For AI-based search (GIN index)
 * 
 * @constraints
 * - notes_user_id_fkey: Foreign key to auth.users
 * - notes_status_check: Ensures valid status values
 * 
 * @triggers
 * - update_updated_at: Auto-updates updated_at on changes
 * - calculate_word_count: Computes word_count on content update
 */
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  title TEXT,
  content TEXT NOT NULL,
  summary TEXT, -- AI-generated summary
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
  word_count INTEGER DEFAULT 0,
  ai_metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  synced BOOLEAN DEFAULT TRUE,
  deleted BOOLEAN DEFAULT FALSE
);
```

4. Configuration Documentation

4.1. Environment Variables

```typescript
/**
 * @file lib/config.ts
 * @description Application configuration and environment variables
 * 
 * @required Environment Variables:
 * - VITE_SUPABASE_URL: Supabase project URL
 * - VITE_SUPABASE_ANON_KEY: Supabase anonymous key
 * - VITE_CLERK_PUBLISHABLE_KEY: Clerk frontend key
 * - VITE_APP_URL: Application base URL
 * 
 * @optional Environment Variables:
 * - VITE_SENTRY_DSN: Sentry error tracking (production)
 * - VITE_STRIPE_PUBLISHABLE_KEY: Payment processing (future)
 */
export const config = {
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  },
  clerk: {
    publishableKey: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
  },
  app: {
    url: import.meta.env.VITE_APP_URL,
    environment: import.meta.env.MODE, // 'development' | 'production'
  },
} as const;
```

4.2. React Query Configuration

```typescript
/**
 * @file lib/query-client.ts
 * @description React Query client configuration with persistence
 * 
 * @features
 * - Offline persistence via IndexedDB
 * - Optimistic updates for better UX
 * - Automatic retry with exponential backoff
 * - Garbage collection for memory management
 * 
 * @cacheConfig
 * - staleTime: 2 minutes (data considered fresh)
 * - cacheTime: 10 minutes (data kept in memory)
 * - retry: 3 attempts with backoff
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors, only on 5xx or network errors
        if (error instanceof Error && 'status' in error) {
          return (error as any).status >= 500 && failureCount < 3;
        }
        return failureCount < 3;
      },
    },
    mutations: {
      retry: 1,
    },
  },
});
```

5. Testing Documentation

5.1. Test Structure and Conventions

```typescript
/**
 * @file features/notes/__tests__/useNotes.test.ts
 * @description Unit tests for notes custom hook
 * 
 * @test-scenarios
 * - Loading state management
 * - Successful note creation
 * - Error handling for failed operations
 * - Optimistic update behavior
 * - Cache invalidation on mutations
 * 
 * @mock-data
 * - mockNotes: Sample note data for testing
 * - mockUser: Authenticated user context
 * - mockSupabase: Mocked Supabase client responses
 */
describe('useNotes', () => {
  beforeEach(() => {
    queryClient.clear();
    vi.clearAllMocks();
  });

  it('should create a note optimistically', async () => {
    // Test implementation
  });

  it('should handle creation errors gracefully', async () => {
    // Test implementation
  });
});
```

5.2. Component Testing Examples

```typescript
/**
 * @file components/__tests__/NoteEditor.test.tsx
 * @description Component integration tests for NoteEditor
 * 
 * @testing-library Best Practices:
 * - Use screen for queries
 * - Prefer userEvent over fireEvent
 * - Mock external dependencies
 * - Test accessibility attributes
 */
describe('NoteEditor', () => {
  const mockNote = createMockNote();
  const mockOnSave = vi.fn();

  it('should render note content correctly', () => {
    render(<NoteEditor initialNote={mockNote} onSave={mockOnSave} />);
    
    expect(screen.getByDisplayValue(mockNote.title)).toBeInTheDocument();
    expect(screen.getByText(mockNote.content)).toBeInTheDocument();
  });

  it('should call onSave when content changes', async () => {
    const user = userEvent.setup();
    render(<NoteEditor initialNote={mockNote} onSave={mockOnSave} />);
    
    await user.type(screen.getByRole('textbox'), 'New content');
    
    // Wait for debounced auto-save
    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(
        expect.objectContaining({ content: 'New content' })
      );
    });
  });
});
```

6. Deployment and Build Documentation

6.1. Build Process Documentation

```typescript
/**
 * @file vite.config.ts
 * @description Vite build configuration with optimizations
 * 
 * @optimizations
 * - Code splitting by routes
 * - Chunk size warnings enabled
 * - Bundle analyzer in build mode
 * - PWA manifest generation (future)
 * 
 * @plugins
 * - @vitejs/plugin-react: React fast refresh
 * - vite-plugin-pwa: Progressive web app features
 * - vite-plugin-checker: TypeScript and ESLint checking
 */
export default defineConfig({
  plugins: [
    react(),
    checker({ typescript: true }),
  ],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          ai: ['ai', 'openai'], // Future AI SDKs
        },
      },
    },
  },
});
```

7. Maintenance and Contributing Guidelines

7.1. Code Review Checklist

```markdown
## Code Review Checklist

### Documentation
- [ ] JSDoc comments for public functions and components
- [ ] Complex logic has inline explanations
- [ ] README updated if needed
- [ ] TypeScript types are precise and descriptive

### Testing
- [ ] Unit tests cover happy paths and edge cases
- [ ] Integration tests for component interactions
- [ ] Mock external dependencies appropriately
- [ ] Test files follow naming convention (*.test.ts)

### Architecture
- [ ] Follows feature-first structure
- [ ] No circular dependencies
- [ ] Proper separation of concerns
- [ ] Uses appropriate design patterns

### Performance
- [ ] No unnecessary re-renders
- [ ] Efficient database queries
- [ ] Proper memoization where needed
- [ ] Bundle size considerations
```

This comprehensive code documentation ensures that the codebase remains maintainable, scalable, and accessible to both current and future developers working on the Intelligent Notepad application.

```

This `code-documentation.md` provides complete standards for:

1. **Code commenting** with JSDoc and inline explanations
2. **Architecture documentation** for the feature-first, DDD structure
3. **API documentation** for Supabase functions
4. **Configuration documentation** for environment setup
5. **Testing documentation** with examples and best practices
6. **Deployment and maintenance** guidelines

The documentation follows the same high standards as your tech stack and ensures any developer can understand, maintain, and extend the codebase effectively.