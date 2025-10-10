import { create } from 'zustand';
import { Note, NotesFilter } from '../features/notes/types';

interface NotesStore {
  notes: Note[];
  selectedNote: Note | null;
  filter: NotesFilter;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  removeNote: (id: string) => void;
  setSelectedNote: (note: Note | null) => void;
  setFilter: (filter: Partial<NotesFilter>) => void;
  clearFilter: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Computed
  getFilteredNotes: () => Note[];
  getFavoriteNotes: () => Note[];
  getArchivedNotes: () => Note[];
  getRecentNotes: (limit?: number) => Note[];
}

export const useNotesStore = create<NotesStore>((set, get) => ({
  notes: [],
  selectedNote: null,
  filter: {},
  isLoading: false,
  error: null,

  setNotes: (notes) => set({ notes }),
  
  addNote: (note) => set((state) => ({ 
    notes: [note, ...state.notes] 
  })),
  
  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    ),
    selectedNote: state.selectedNote?.id === id 
      ? { ...state.selectedNote, ...updates } 
      : state.selectedNote
  })),
  
  removeNote: (id) => set((state) => ({
    notes: state.notes.filter(note => note.id !== id),
    selectedNote: state.selectedNote?.id === id ? null : state.selectedNote
  })),
  
  setSelectedNote: (note) => set({ selectedNote: note }),
  
  setFilter: (filter) => set((state) => ({ 
    filter: { ...state.filter, ...filter } 
  })),
  
  clearFilter: () => set({ filter: {} }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),

  // Computed getters
  getFilteredNotes: () => {
    const { notes, filter } = get();
    
    return notes.filter(note => {
      if (filter.search) {
        const searchLower = filter.search.toLowerCase();
        if (!note.title.toLowerCase().includes(searchLower) && 
            !note.content.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      
      if (filter.isFavorite !== undefined && note.isFavorite !== filter.isFavorite) {
        return false;
      }
      
      if (filter.isArchived !== undefined && note.isArchived !== filter.isArchived) {
        return false;
      }
      
      if (filter.tags && filter.tags.length > 0) {
        const hasTag = filter.tags.some(tag => note.tags.includes(tag));
        if (!hasTag) return false;
      }
      
      return true;
    }).sort((a, b) => {
      const { sortBy = 'updatedAt', sortOrder = 'desc' } = filter;
      
      let aValue: any = a[sortBy as keyof Note];
      let bValue: any = b[sortBy as keyof Note];
      
      if (sortBy === 'updatedAt' || sortBy === 'createdAt') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  },
  
  getFavoriteNotes: () => {
    const { notes } = get();
    return notes.filter(note => note.isFavorite && !note.isArchived);
  },
  
  getArchivedNotes: () => {
    const { notes } = get();
    return notes.filter(note => note.isArchived);
  },
  
  getRecentNotes: (limit = 5) => {
    const { notes } = get();
    return notes
      .filter(note => !note.isArchived)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit);
  },
}));