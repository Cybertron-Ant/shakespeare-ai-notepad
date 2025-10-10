# Code Standards

This document outlines the coding standards and best practices for Shakespeare AI Notepad.

## General Principles

### Code Quality
- Write clean, readable, and maintainable code
- Follow the principle of least surprise
- Prefer composition over inheritance
- Keep functions small and focused
- Use meaningful names for variables, functions, and classes

### Performance
- Optimize for readability first, performance second
- Use React best practices (memo, useMemo, useCallback when needed)
- Avoid premature optimization
- Profile before optimizing

## TypeScript Standards

### Type Definitions

```typescript
// ✅ Good: Explicit and descriptive types
interface Note {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
  tags: string[]
  isPublished: boolean
}

// ❌ Bad: Using 'any' type
interface Note {
  id: any
  data: any
}

// ✅ Good: Union types for specific values
type NoteStatus = 'draft' | 'published' | 'archived'

// ❌ Bad: Generic string for specific values
type NoteStatus = string
```

### Function Types

```typescript
// ✅ Good: Explicit function signatures
type CreateNoteHandler = (note: Omit<Note, 'id' | 'createdAt'>) => Promise<Note>

// ✅ Good: Generic types when appropriate
interface ApiResponse<T> {
  data: T
  error?: string
  success: boolean
}

// ✅ Good: Utility types
type UpdateNoteData = Partial<Pick<Note, 'title' | 'content' | 'tags'>>
```

### Import/Export Standards

```typescript
// ✅ Good: Named exports for utilities
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US').format(date)
}

// ✅ Good: Default exports for components
export default function NoteEditor({ note }: { note: Note }) {
  return <div>{note.title}</div>
}

// ✅ Good: Barrel exports for clean imports
// src/components/index.ts
export { Button } from './ui/button'
export { Input } from './ui/input'
export { Card } from './ui/card'
```

## React Standards

### Component Structure

```typescript
// ✅ Good: Functional component with proper typing
interface NoteCardProps {
  note: Note
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  className?: string
}

export function NoteCard({ note, onEdit, onDelete, className }: NoteCardProps) {
  const handleEdit = useCallback(() => {
    onEdit(note.id)
  }, [note.id, onEdit])

  return (
    <div className={cn('note-card', className)}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <button onClick={handleEdit}>Edit</button>
    </div>
  )
}
```

### Hooks Usage

```typescript
// ✅ Good: Custom hooks for reusable logic
function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  
  const fetchNotes = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.getNotes()
      setNotes(data)
    } catch (error) {
      console.error('Failed to fetch notes:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  return { notes, loading, refetch: fetchNotes }
}

// ✅ Good: Proper dependency arrays
useEffect(() => {
  const timer = setTimeout(() => {
    saveNote(note)
  }, 1000)

  return () => clearTimeout(timer)
}, [note, saveNote])
```

### State Management

```typescript
// ✅ Good: Zustand store structure
interface NotesStore {
  notes: Note[]
  selectedNote: Note | null
  loading: boolean
  
  // Actions
  setNotes: (notes: Note[]) => void
  selectNote: (note: Note | null) => void
  addNote: (note: Note) => void
  updateNote: (id: string, updates: Partial<Note>) => void
  deleteNote: (id: string) => void
}

export const useNotesStore = create<NotesStore>((set, get) => ({
  notes: [],
  selectedNote: null,
  loading: false,
  
  setNotes: (notes) => set({ notes }),
  selectNote: (note) => set({ selectedNote: note }),
  addNote: (note) => set((state) => ({ 
    notes: [...state.notes, note] 
  })),
  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    )
  })),
  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter(note => note.id !== id),
    selectedNote: state.selectedNote?.id === id ? null : state.selectedNote
  }))
}))
```

## Styling Standards

### Tailwind CSS

```typescript
// ✅ Good: Use cn utility for conditional classes
import { cn } from '@/lib/utils'

function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md font-medium',
        {
          'bg-primary text-primary-foreground': variant === 'default',
          'bg-secondary text-secondary-foreground': variant === 'secondary',
          'h-10 px-4 py-2': size === 'default',
          'h-9 px-3': size === 'sm',
        },
        className
      )}
      {...props}
    />
  )
}

// ✅ Good: Consistent spacing and sizing
<div className="flex flex-col gap-4 p-6">
  <h2 className="text-2xl font-semibold">Title</h2>
  <p className="text-muted-foreground">Description</p>
</div>
```

### Component Variants

```typescript
// ✅ Good: Use class-variance-authority for variants
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)
```

## Error Handling

### Frontend Error Handling

```typescript
// ✅ Good: Proper error boundaries
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />
    }

    return this.props.children
  }
}

// ✅ Good: Async error handling
async function createNote(noteData: CreateNoteData): Promise<Note> {
  try {
    const response = await api.post('/notes', noteData)
    return response.data
  } catch (error) {
    if (error instanceof ApiError) {
      throw new Error(`Failed to create note: ${error.message}`)
    }
    throw new Error('An unexpected error occurred')
  }
}
```

### API Error Handling

```typescript
// ✅ Good: Structured error responses
interface ApiError {
  code: string
  message: string
  details?: Record<string, any>
}

// ✅ Good: Error handling in React Query
function useCreateNote() {
  return useMutation({
    mutationFn: createNote,
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
    onSuccess: (note: Note) => {
      toast({
        title: 'Success',
        description: 'Note created successfully',
      })
      queryClient.invalidateQueries(['notes'])
    },
  })
}
```

## Testing Standards

### Unit Tests

```typescript
// ✅ Good: Descriptive test names and structure
describe('NoteCard', () => {
  const mockNote: Note = {
    id: '1',
    title: 'Test Note',
    content: 'Test content',
    createdAt: new Date(),
    updatedAt: new Date(),
    tags: ['test'],
    isPublished: false,
  }

  it('should render note title and content', () => {
    render(<NoteCard note={mockNote} onEdit={vi.fn()} onDelete={vi.fn()} />)
    
    expect(screen.getByText('Test Note')).toBeInTheDocument()
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('should call onEdit when edit button is clicked', async () => {
    const onEdit = vi.fn()
    render(<NoteCard note={mockNote} onEdit={onEdit} onDelete={vi.fn()} />)
    
    await user.click(screen.getByRole('button', { name: /edit/i }))
    
    expect(onEdit).toHaveBeenCalledWith('1')
  })
})
```

### Integration Tests

```typescript
// ✅ Good: Test user workflows
describe('Notes Management', () => {
  it('should create, edit, and delete a note', async () => {
    render(<App />)
    
    // Create note
    await user.click(screen.getByRole('button', { name: /new note/i }))
    await user.type(screen.getByLabelText(/title/i), 'My New Note')
    await user.type(screen.getByLabelText(/content/i), 'Note content')
    await user.click(screen.getByRole('button', { name: /save/i }))
    
    // Verify note appears
    expect(screen.getByText('My New Note')).toBeInTheDocument()
    
    // Edit note
    await user.click(screen.getByRole('button', { name: /edit/i }))
    await user.clear(screen.getByLabelText(/title/i))
    await user.type(screen.getByLabelText(/title/i), 'Updated Note')
    await user.click(screen.getByRole('button', { name: /save/i }))
    
    // Verify update
    expect(screen.getByText('Updated Note')).toBeInTheDocument()
    
    // Delete note
    await user.click(screen.getByRole('button', { name: /delete/i }))
    await user.click(screen.getByRole('button', { name: /confirm/i }))
    
    // Verify deletion
    expect(screen.queryByText('Updated Note')).not.toBeInTheDocument()
  })
})
```

## Documentation Standards

### Code Comments

```typescript
// ✅ Good: Explain why, not what
/**
 * Debounces the save operation to prevent excessive API calls
 * while the user is actively typing. This improves performance
 * and reduces server load.
 */
const debouncedSave = useMemo(
  () => debounce(saveNote, 1000),
  [saveNote]
)

// ✅ Good: Document complex business logic
/**
 * Calculates the reading time estimate based on average reading speed
 * of 200 words per minute. Rounds up to the nearest minute.
 */
function calculateReadingTime(content: string): number {
  const wordCount = content.split(/\s+/).length
  return Math.ceil(wordCount / 200)
}
```

### JSDoc Comments

```typescript
/**
 * Creates a new note with the provided data
 * 
 * @param noteData - The note data to create
 * @returns Promise that resolves to the created note
 * @throws {ApiError} When the API request fails
 * @throws {ValidationError} When the note data is invalid
 * 
 * @example
 * ```typescript
 * const note = await createNote({
 *   title: 'My Note',
 *   content: 'Note content'
 * })
 * ```
 */
async function createNote(noteData: CreateNoteData): Promise<Note> {
  // Implementation
}
```

## File Organization

### File Naming

```
// ✅ Good: Consistent naming conventions
components/
├── ui/
│   ├── button.tsx           # kebab-case for files
│   ├── input.tsx
│   └── card.tsx
├── layout/
│   ├── header.tsx
│   ├── sidebar.tsx
│   └── layout.tsx
└── notes/
    ├── note-card.tsx
    ├── note-editor.tsx
    └── notes-list.tsx

// ✅ Good: Component naming
export function NoteCard() {}     # PascalCase for components
export const useNotes = () => {}  # camelCase for hooks
export const API_ENDPOINTS = {}   # SCREAMING_SNAKE_CASE for constants
```

### Import Organization

```typescript
// ✅ Good: Import order
// 1. React and external libraries
import React, { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'

// 2. Internal utilities and types
import { cn } from '@/lib/utils'
import type { Note } from '@/types/note'

// 3. Components
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

// 4. Relative imports
import { useNotes } from './use-notes'
import './note-card.css'
```

## Performance Guidelines

### React Performance

```typescript
// ✅ Good: Memoize expensive calculations
const expensiveValue = useMemo(() => {
  return notes.filter(note => note.isPublished)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}, [notes])

// ✅ Good: Memoize callback functions passed to children
const handleNoteSelect = useCallback((noteId: string) => {
  setSelectedNoteId(noteId)
  router.push(`/notes/${noteId}`)
}, [router])

// ✅ Good: Use React.memo for pure components
export const NoteCard = React.memo(function NoteCard({ note, onSelect }: Props) {
  return (
    <div onClick={() => onSelect(note.id)}>
      {note.title}
    </div>
  )
})
```

### Bundle Size

```typescript
// ✅ Good: Dynamic imports for code splitting
const NoteEditor = lazy(() => import('./note-editor'))
const AIAssistant = lazy(() => import('../ai/ai-assistant'))

// ✅ Good: Tree-shakable imports
import { format } from 'date-fns/format'
import { isValid } from 'date-fns/isValid'

// ❌ Bad: Imports entire library
import * as dateFns from 'date-fns'
```

## Accessibility Standards

```typescript
// ✅ Good: Semantic HTML and ARIA attributes
<button
  type="button"
  aria-label="Delete note"
  aria-describedby="delete-help-text"
  onClick={handleDelete}
>
  <TrashIcon aria-hidden="true" />
</button>

// ✅ Good: Keyboard navigation
function NotesList({ notes }: Props) {
  const handleKeyDown = (event: KeyboardEvent, noteId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectNote(noteId)
    }
  }

  return (
    <div role="list">
      {notes.map(note => (
        <div
          key={note.id}
          role="listitem"
          tabIndex={0}
          onKeyDown={(e) => handleKeyDown(e, note.id)}
          onClick={() => selectNote(note.id)}
        >
          {note.title}
        </div>
      ))}
    </div>
  )
}
```

## Security Guidelines

```typescript
// ✅ Good: Input sanitization
import DOMPurify from 'dompurify'

function renderNoteContent(content: string) {
  const sanitized = DOMPurify.sanitize(content)
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />
}

// ✅ Good: Validate user input
const noteSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().max(50000),
  tags: z.array(z.string()).max(10)
})

function validateNoteData(data: unknown): Note {
  return noteSchema.parse(data)
}
```