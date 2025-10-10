import React, { useState } from 'react';
import { Note, NotesFilter } from '../types';
import { NoteCard } from './NoteCard';

interface NotesListProps {
  notes: Note[];
  selectedNote?: Note | null;
  onSelectNote?: (note: Note) => void;
  onCreateNote?: () => void;
  onToggleFavorite?: (noteId: string) => void;
  onToggleArchive?: (noteId: string) => void;
  onDeleteNote?: (noteId: string) => void;
  filter?: NotesFilter;
  onFilterChange?: (filter: Partial<NotesFilter>) => void;
  isLoading?: boolean;
}

export const NotesList: React.FC<NotesListProps> = ({
  notes,
  selectedNote,
  onSelectNote,
  onCreateNote,
  onToggleFavorite,
  onToggleArchive,
  onDeleteNote,
  filter = {},
  onFilterChange,
  isLoading = false,
}) => {
  const [searchQuery, setSearchQuery] = useState(filter.search || '');
  const [sortBy, setSortBy] = useState(filter.sortBy || 'updatedAt');
  const [sortOrder, setSortOrder] = useState(filter.sortOrder || 'desc');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onFilterChange?.({ search: query });
  };

  const handleSortChange = (newSortBy: string) => {
    const newSortOrder = sortBy === newSortBy && sortOrder === 'desc' ? 'asc' : 'desc';
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    onFilterChange?.({ sortBy: newSortBy, sortOrder: newSortOrder });
  };

  const handleFilterToggle = (filterType: 'isFavorite' | 'isArchived') => {
    const currentValue = filter[filterType];
    onFilterChange?.({ [filterType]: currentValue ? undefined : true });
  };

  const filteredNotes = notes.filter(note => {
    if (filter.search && !note.title.toLowerCase().includes(filter.search.toLowerCase()) && 
        !note.content.toLowerCase().includes(filter.search.toLowerCase())) {
      return false;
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
  });

  if (isLoading) {
    return (
      <div className="w-80 bg-gray-50 border-r border-gray-200 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Notes</h2>
          <button
            onClick={onCreateNote}
            className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            title="Create new note"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search notes..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <button
              onClick={() => handleFilterToggle('isFavorite')}
              className={`px-3 py-1 text-xs rounded-full border ${
                filter.isFavorite 
                  ? 'bg-yellow-100 text-yellow-800 border-yellow-300' 
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Favorites
            </button>
            <button
              onClick={() => handleFilterToggle('isArchived')}
              className={`px-3 py-1 text-xs rounded-full border ${
                filter.isArchived 
                  ? 'bg-gray-100 text-gray-800 border-gray-300' 
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Archived
            </button>
          </div>

          {/* Sort */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [newSortBy, newSortOrder] = e.target.value.split('-');
              setSortBy(newSortBy);
              setSortOrder(newSortOrder);
              onFilterChange?.({ sortBy: newSortBy, sortOrder: newSortOrder });
            }}
            className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="updatedAt-desc">Latest</option>
            <option value="updatedAt-asc">Oldest</option>
            <option value="title-asc">Title A-Z</option>
            <option value="title-desc">Title Z-A</option>
            <option value="wordCount-desc">Most words</option>
            <option value="wordCount-asc">Least words</option>
          </select>
        </div>
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredNotes.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="font-medium">No notes found</p>
            <p className="text-sm">Create your first note to get started</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onSelect={onSelectNote}
              onToggleFavorite={onToggleFavorite}
              onToggleArchive={onToggleArchive}
              onDelete={onDeleteNote}
              isSelected={selectedNote?.id === note.id}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="text-xs text-gray-500 text-center">
          {filteredNotes.length} of {notes.length} notes
        </div>
      </div>
    </div>
  );
};