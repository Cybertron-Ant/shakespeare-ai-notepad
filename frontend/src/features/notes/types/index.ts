export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isArchived: boolean;
  isFavorite: boolean;
  wordCount: number;
  readingTime: number; // in minutes
}

export interface CreateNoteData {
  title: string;
  content?: string;
  tags?: string[];
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
  tags?: string[];
  isArchived?: boolean;
  isFavorite?: boolean;
}

export interface NotesFilter {
  search?: string;
  tags?: string[];
  isArchived?: boolean;
  isFavorite?: boolean;
  sortBy?: 'createdAt' | 'updatedAt' | 'title' | 'wordCount';
  sortOrder?: 'asc' | 'desc';
}

export interface NotesState {
  notes: Note[];
  selectedNote: Note | null;
  isLoading: boolean;
  error: string | null;
  filter: NotesFilter;
}

export interface NoteStats {
  totalNotes: number;
  totalWords: number;
  averageWordsPerNote: number;
  totalReadingTime: number;
  favoriteNotes: number;
  archivedNotes: number;
  mostUsedTags: Array<{ tag: string; count: number }>;
}