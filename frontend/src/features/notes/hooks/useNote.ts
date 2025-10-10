import { useState, useEffect } from 'react';
import { Note, UpdateNoteData } from '../types';
import { notesService } from '../services/notesService';

export const useNote = (noteId: string | null) => {
  const [note, setNote] = useState<Note | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (!noteId) {
      setNote(null);
      setIsLoading(false);
      setError(null);
      setIsDirty(false);
      return;
    }

    const fetchNote = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetchedNote = await notesService.getNote(noteId);
        setNote(fetchedNote);
        setIsDirty(false);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch note');
        setNote(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNote();
  }, [noteId]);

  const updateNote = async (data: UpdateNoteData): Promise<Note | null> => {
    if (!note) return null;

    try {
      const updatedNote = await notesService.updateNote(note.id, data);
      setNote(updatedNote);
      setIsDirty(false);
      return updatedNote;
    } catch (err: any) {
      setError(err.message || 'Failed to update note');
      throw err;
    }
  };

  const updateNoteContent = (content: string) => {
    if (!note) return;

    const wordCount = notesService.calculateWordCount(content);
    const readingTime = notesService.calculateReadingTime(content);

    setNote(prev => prev ? {
      ...prev,
      content,
      wordCount,
      readingTime,
      updatedAt: new Date(),
    } : null);
    setIsDirty(true);
  };

  const updateNoteTitle = (title: string) => {
    if (!note) return;

    setNote(prev => prev ? {
      ...prev,
      title,
      updatedAt: new Date(),
    } : null);
    setIsDirty(true);
  };

  const updateNoteTags = (tags: string[]) => {
    if (!note) return;

    setNote(prev => prev ? {
      ...prev,
      tags,
      updatedAt: new Date(),
    } : null);
    setIsDirty(true);
  };

  const saveNote = async (): Promise<Note | null> => {
    if (!note || !isDirty) return note;

    return await updateNote({
      title: note.title,
      content: note.content,
      tags: note.tags,
    });
  };

  const toggleFavorite = async (): Promise<void> => {
    if (!note) return;
    await updateNote({ isFavorite: !note.isFavorite });
  };

  const toggleArchive = async (): Promise<void> => {
    if (!note) return;
    await updateNote({ isArchived: !note.isArchived });
  };

  const resetNote = () => {
    if (noteId) {
      // Refetch the original note
      const fetchNote = async () => {
        try {
          const fetchedNote = await notesService.getNote(noteId);
          setNote(fetchedNote);
          setIsDirty(false);
        } catch (err: any) {
          setError(err.message || 'Failed to reset note');
        }
      };
      fetchNote();
    }
  };

  return {
    note,
    isLoading,
    error,
    isDirty,
    updateNote,
    updateNoteContent,
    updateNoteTitle,
    updateNoteTags,
    saveNote,
    toggleFavorite,
    toggleArchive,
    resetNote,
  };
};