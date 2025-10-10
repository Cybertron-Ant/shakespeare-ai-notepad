
```markdown
# State Management & Data Flow Documentation

## 1. Overview
The application employs a hybrid state management strategy to deliver a real-time, offline-first, and highly responsive user experience. The responsibilities are cleanly separated between **Zustand** for global UI state and **React Query** for server-state synchronization, caching, and persistence.

## 2. State Management Libraries
- **React Query (TanStack Query):** Primary library for data fetching, caching, background updates, and offline persistence. Manages all state derived from the Supabase backend.
- **Zustand:** Lightweight state manager for global client-side UI state that is not persisted to the backend.

## 3. State Breakdown & Responsibilities

### 3.1. React Query (Server State & Cache)
Manages all asynchronous data and its lifecycle.

| Data Type | Query Key | Purpose |
| :--- | :--- | :--- |
| Notes List | `['notes', userId]` | Paginated or full list of notes for the Dashboard. |
| Single Note | `['note', noteId]` | Full data for a specific note in the Editor. |
| Tags | `['tags', userId]` | List of all tags for the current user. |
| AI Workspace History | `['ai-history', userId]` | History of prompts and results in the AI Workspace. |

**Cache Configuration:**
- **`staleTime`:** `2 * 60 * 1000` (2 minutes). Data is considered fresh for 2 minutes, preventing background refetches during this time.
- **`cacheTime`:** `10 * 60 * 1000` (10 minutes). Unused data is kept in memory for 10 minutes before being garbage collected.
- **Persistence:** The React Query cache is persisted to `localStorage` or `IndexedDB` via `createSyncStoragePersister` to enable instant reloads and offline operation.

### 3.2. Zustand (Global Client State)
Manages reactive UI state that is not part of the backend data model.

**Store: `uiStore`**
```typescript
interface UIStore {
  // Editor State
  activeNoteId: string | null;
  isEditorDirty: boolean;

  // Dashboard State
  noteFilters: {
    searchQuery: string;
    selectedTagIds: string[];
    status: 'all' | 'draft' | 'active' | 'archived';
  };

  // Modal State
  activeModal: 'ai-workspace' | 'settings' | 'tag-manager' | null;

  // Theme
  theme: 'light' | 'dark';

  // Actions
  setActiveNote: (noteId: string | null) => void;
  setEditorDirty: (isDirty: boolean) => void;
  updateNoteFilters: (filters: Partial<UIStore['noteFilters']>) => void;
  openModal: (modal: UIStore['activeModal']) => void;
  closeModal: () => void;
  toggleTheme: () => void;
}
```

4. Core Data Flows

4.1. Dashboard Initialization & Real-Time Updates

1. Initial Load: The DashboardPage component uses useQuery(['notes', userId], fetchNotes) to fetch the initial list.
2. Real-Time Subscription: On a successful connection, a Supabase real-time channel is set up on the notes table, filtered by user_id=userId.
3. Cache Updates: The subscription listener uses the QueryClient to directly update the cache (queryClient.setQueryData) on INSERT, UPDATE, or DELETE events, ensuring the UI updates instantly across all tabs/devices.

4.2. Note Editing with Optimistic Updates

1. Mutation Setup: The Editor uses useMutation(updateNote).
2. Optimistic Update: On mutation trigger, the onMutate function saves the current state and immediately updates the ['note', noteId] and ['notes', userId] caches with the new data, providing instant UI feedback.
3. Persistence & Sync: The mutation attempts to update the note in Supabase.
   · Success: The cache is invalidated, triggering a subtle background re-fetch to ensure consistency. ['notes', userId] is specifically invalidated to update the list view (e.g., updated_at).
   · Error: The onError function rolls back the optimistic update using the saved previous state and shows a Sonner toast error. The change is queued for retry upon reconnection.

4.3. Offline-First Synchronization

1. Reads: All useQuery hooks first return data from the persisted cache if available, providing an instant experience even offline.
2. Writes: useMutation calls that fail due to network issues are automatically retried by React Query when the connection is restored.
3. Conflict Resolution: The current strategy is "last write wins" based on the updated_at timestamp. Future enhancement could use Supabase's native conflict resolution or a custom AI-diffing strategy.

4. Integration with Supabase Realtime

The real-time subscriptions are managed declaratively within custom hooks (e.g., useNotesSubscription).

```typescript
// Example: useNotesSubscription hook
export const useNotesSubscription = (userId: string) => {
  const queryClient = useQueryClient();
  useEffect(() => {
    const channel = supabase
      .channel('public:notes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notes',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          // Handle INSERT, UPDATE, DELETE
          queryClient.invalidateQueries(['notes', userId]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, queryClient]);
};
```

```

***








***
