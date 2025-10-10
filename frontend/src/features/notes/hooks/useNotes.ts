import { useState, useEffect, useCallback } from 'react';
import { Note, NotesFilter, CreateNoteData, UpdateNoteData } from '../types';
import { notesService } from '../services/notesService';

export const useNotes = (initialFilter?: NotesFilter) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<NotesFilter>(initialFilter || {});

  const fetchNotes = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedNotes = await notesService.getNotes(filter);
      setNotes(fetchedNotes);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch notes');
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const createNote = async (data: CreateNoteData): Promise<Note> => {
    try {
      const newNote = await notesService.createNote(data);
      setNotes(prev => [newNote, ...prev]);
      return newNote;
    } catch (err: any) {
      setError(err.message || 'Failed to create note');
      throw err;
    }
  };

  const updateNote = async (id: string, data: UpdateNoteData): Promise<Note> => {
    try {
      const updatedNote = await notesService.updateNote(id, data);
      setNotes(prev => prev.map(note => note.id === id ? updatedNote : note));
      return updatedNote;
    } catch (err: any) {
      setError(err.message || 'Failed to update note');
      throw err;
    }
  };

  const deleteNote = async (id: string): Promise<void> => {
    try {
      await notesService.deleteNote(id);
      setNotes(prev => prev.filter(note => note.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete note');
      throw err;
    }
  };

  const duplicateNote = async (id: string): Promise<Note> => {
    try {
      const duplicatedNote = await notesService.duplicateNote(id);
      setNotes(prev => [duplicatedNote, ...prev]);
      return duplicatedNote;
    } catch (err: any) {
      setError(err.message || 'Failed to duplicate note');
      throw err;
    }
  };

  const toggleFavorite = async (id: string): Promise<void> => {
    const note = notes.find(n => n.id === id);
    if (note) {
      await updateNote(id, { isFavorite: !note.isFavorite });
    }
  };

  const toggleArchive = async (id: string): Promise<void> => {
    const note = notes.find(n => n.id === id);
    if (note) {
      await updateNote(id, { isArchived: !note.isArchived });
    }
  };

  const searchNotes = async (query: string): Promise<Note[]> => {
    try {
      return await notesService.searchNotes(query);
    } catch (err: any) {
      setError(err.message || 'Failed to search notes');
      return [];
    }
  };

  const updateFilter = (newFilter: Partial<NotesFilter>) => {
    setFilter(prev => ({ ...prev, ...newFilter }));
  };

  const clearFilter = () => {
    setFilter({});
  };

  const refreshNotes = () => {
    fetchNotes();
  };

  return {
    notes,
    isLoading,
    error,
    filter,
    createNote,
    updateNote,
    deleteNote,
    duplicateNote,
    toggleFavorite,
    toggleArchive,
    searchNotes,
    updateFilter,
    clearFilter,
    refreshNotes,
  };
};