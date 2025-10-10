### **Generated Document: `api.md`**

```markdown
# API Communication & Endpoints Documentation

## 1. Overview
The primary interface with the backend is the **Supabase JavaScript Client**. This provides a seamless, type-safe way to perform CRUD operations. For complex server-side logic, **Supabase Edge Functions** are used. All client-to-database communication is secured by **Row Level Security (RLS)**.

## 2. Supabase Client & Configuration
The client is configured to automatically include the user's JWT (from Clerk) in all requests, which is validated by RLS policies.

```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';
import { Database } from './database.types'; // Generated types

export const supabase = createClient<Database>(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  }
);
```

3. Core API Endpoints & Functions

3.1. Notes Endpoints
Action Method Endpoint / Function Description
List Notes GET supabase.from('notes').select('*') Fetches all notes for the user. Can be extended with pagination.
Get Note GET supabase.from('notes').select('*').eq('id', noteId).single() Fetches a single note by ID.
Create Note POST supabase.from('notes').insert([noteData]) Creates a new note. Returns the created note.
Update Note PATCH supabase.from('notes').update(updates).eq('id', noteId) Updates a note. Used for both content and metadata.
Delete Note DELETE supabase.from('notes').delete().eq('id', noteId) Hard-deletes a note. (Consider soft-delete using deleted flag).

3.2. Tags Endpoints

Action Method Endpoint / Function Description
List Tags GET supabase.from('tags').select('*') Fetches all tags for the user.
Create Tag POST supabase.from('tags').insert([{ name, color }]) Creates a new tag. The unique constraint prevents duplicates.
Delete Tag DELETE supabase.from('tags').delete().eq('id', tagId) Deletes a tag. The ON DELETE CASCADE in note_tags handles cleanup.

3.3. AI Processing Endpoint (Supabase Edge Function)

This function handles all interactions with the Gemini API, keeping API keys secure on the server.
· Endpoint: supabase.functions.invoke('process-note-with-ai', { body: { ... } })
· Purpose: Centralized, secure AI processing.

Request Body:

```typescript
{
  noteId: string;
  action: 'summarize' | 'generate' | 'rewrite' | 'extract-tags';
  // For 'generate' and 'rewrite':
  prompt?: string;
  // For 'rewrite':
  tone?: 'professional' | 'casual' | 'concise';
}
```

Response:

```typescript
{
  success: boolean;
  data?: {
    summary?: string;
    generatedContent?: string;
    tags?: string[];
    // ... other AI outputs
  };
  error?: string;
}
```

4. Error Handling
A consistent error-handling pattern is used across all API calls.

```typescript
// Example: Updating a note
const updateNote = async (noteId: string, updates: Partial<Note>): Promise<Note> => {
  const { data, error } = await supabase
    .from('notes')
    .update(updates)
    .eq('id', noteId)
    .select()
    .single();

  if (error) {
    // Handle specific Supabase error codes if needed
    throw new Error(`Failed to update note: ${error.message}`);
  }

  if (!data) {
    throw new Error('No data returned after update.');
  }

  return data;
};
```

Frontend Integration:
Errors fromuseMutation are caught and displayed to the user via Sonner toasts.

5. Real-Time Event Schema

The application subscribes to the following Postgres changes via Supabase Realtime:

Channel: public:notes

· Event: INSERT, UPDATE, DELETE
· Filter: user_id=eq.${userId}
· Action: Invalidates the ['notes', userId] query cache to trigger a refetch or update the UI.

Channel: public:tags

· Event: INSERT, DELETE
· Filter: user_id=eq.${userId}
· Action: Invalidates the ['tags', userId] query cache.

6. Rate Limiting & Performance