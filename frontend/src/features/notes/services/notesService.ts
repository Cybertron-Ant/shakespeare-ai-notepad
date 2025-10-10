import { Note, CreateNoteData, UpdateNoteData, NotesFilter, NoteStats } from '../types';

class NotesService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

  private getAuthHeaders() {
    const token = localStorage.getItem('auth_token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  async getNotes(filter?: NotesFilter): Promise<Note[]> {
    try {
      const params = new URLSearchParams();
      
      if (filter) {
        if (filter.search) params.append('search', filter.search);
        if (filter.tags?.length) params.append('tags', filter.tags.join(','));
        if (filter.isArchived !== undefined) params.append('archived', filter.isArchived.toString());
        if (filter.isFavorite !== undefined) params.append('favorite', filter.isFavorite.toString());
        if (filter.sortBy) params.append('sortBy', filter.sortBy);
        if (filter.sortOrder) params.append('sortOrder', filter.sortOrder);
      }

      const response = await fetch(`${this.baseUrl}/notes?${params.toString()}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch notes');
      }

      const notes = await response.json();
      return notes.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
    } catch (error) {
      console.error('Get notes error:', error);
      throw error;
    }
  }

  async getNote(id: string): Promise<Note> {
    try {
      const response = await fetch(`${this.baseUrl}/notes/${id}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch note');
      }

      const note = await response.json();
      return {
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      };
    } catch (error) {
      console.error('Get note error:', error);
      throw error;
    }
  }

  async createNote(data: CreateNoteData): Promise<Note> {
    try {
      const response = await fetch(`${this.baseUrl}/notes`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({
          ...data,
          content: data.content || '',
          tags: data.tags || [],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create note');
      }

      const note = await response.json();
      return {
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      };
    } catch (error) {
      console.error('Create note error:', error);
      throw error;
    }
  }

  async updateNote(id: string, data: UpdateNoteData): Promise<Note> {
    try {
      const response = await fetch(`${this.baseUrl}/notes/${id}`, {
        method: 'PATCH',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to update note');
      }

      const note = await response.json();
      return {
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      };
    } catch (error) {
      console.error('Update note error:', error);
      throw error;
    }
  }

  async deleteNote(id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/notes/${id}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to delete note');
      }
    } catch (error) {
      console.error('Delete note error:', error);
      throw error;
    }
  }

  async duplicateNote(id: string): Promise<Note> {
    try {
      const response = await fetch(`${this.baseUrl}/notes/${id}/duplicate`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to duplicate note');
      }

      const note = await response.json();
      return {
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      };
    } catch (error) {
      console.error('Duplicate note error:', error);
      throw error;
    }
  }

  async getNotesStats(): Promise<NoteStats> {
    try {
      const response = await fetch(`${this.baseUrl}/notes/stats`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch notes stats');
      }

      return await response.json();
    } catch (error) {
      console.error('Get notes stats error:', error);
      throw error;
    }
  }

  async searchNotes(query: string): Promise<Note[]> {
    try {
      const response = await fetch(`${this.baseUrl}/notes/search?q=${encodeURIComponent(query)}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to search notes');
      }

      const notes = await response.json();
      return notes.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
    } catch (error) {
      console.error('Search notes error:', error);
      throw error;
    }
  }

  // Utility methods
  calculateWordCount(content: string): number {
    return content.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  calculateReadingTime(content: string): number {
    const wordsPerMinute = 200; // Average reading speed
    const wordCount = this.calculateWordCount(content);
    return Math.ceil(wordCount / wordsPerMinute);
  }

  extractTags(content: string): string[] {
    const tagRegex = /#(\w+)/g;
    const matches = content.match(tagRegex);
    return matches ? matches.map(tag => tag.substring(1)) : [];
  }
}

export const notesService = new NotesService();