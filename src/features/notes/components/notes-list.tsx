import { formatRelativeTime } from '@/lib/utils'
import { FileText, Pin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Note {
  id: string
  title: string
  content: string
  updatedAt: string
  isPinned: boolean
  tags: string[]
}

interface NotesListProps {
  viewMode: 'grid' | 'list'
  searchQuery: string
  selectedNoteId: string | null
  onSelectNote: (id: string) => void
}

// Mock data - replace with real data from your store/API
const mockNotes: Note[] = [
  {
    id: '1',
    title: 'Meeting Notes - Q4 Planning',
    content: 'Discussed quarterly goals, budget allocation, and team restructuring...',
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isPinned: true,
    tags: ['work', 'meeting'],
  },
  {
    id: '2',
    title: 'Blog Post Draft: AI in Writing',
    content: 'The future of artificial intelligence in creative writing is fascinating...',
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    isPinned: false,
    tags: ['blog', 'ai', 'writing'],
  },
  {
    id: '3',
    title: 'Project Ideas Brainstorm',
    content: '1. Mobile app for note-taking\n2. AI writing assistant\n3. Collaborative editor...',
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    isPinned: false,
    tags: ['ideas', 'projects'],
  },
]

export function NotesList({ viewMode, searchQuery, selectedNoteId, onSelectNote }: NotesListProps) {
  const filteredNotes = mockNotes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const pinnedNotes = filteredNotes.filter(note => note.isPinned)
  const regularNotes = filteredNotes.filter(note => !note.isPinned)

  const renderNote = (note: Note) => {
    const isSelected = selectedNoteId === note.id
    
    if (viewMode === 'grid') {
      return (
        <div
          key={note.id}
          onClick={() => onSelectNote(note.id)}
          className={cn(
            'p-4 border rounded-lg cursor-pointer transition-colors hover:bg-accent',
            isSelected && 'bg-accent border-primary'
          )}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-medium text-sm line-clamp-1">{note.title}</h3>
            {note.isPinned && <Pin className="h-3 w-3 text-muted-foreground" />}
          </div>
          <p className="text-xs text-muted-foreground line-clamp-3 mb-3">
            {note.content}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {note.tags.slice(0, 2).map(tag => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 bg-secondary text-xs rounded"
                >
                  {tag}
                </span>
              ))}
              {note.tags.length > 2 && (
                <span className="text-xs text-muted-foreground">
                  +{note.tags.length - 2}
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {formatRelativeTime(note.updatedAt)}
            </span>
          </div>
        </div>
      )
    }

    return (
      <div
        key={note.id}
        onClick={() => onSelectNote(note.id)}
        className={cn(
          'p-3 border-b cursor-pointer transition-colors hover:bg-accent',
          isSelected && 'bg-accent border-l-4 border-l-primary'
        )}
      >
        <div className="flex items-start gap-3">
          <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-sm truncate">{note.title}</h3>
              {note.isPinned && <Pin className="h-3 w-3 text-muted-foreground" />}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
              {note.content}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {note.tags.slice(0, 3).map(tag => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 bg-secondary text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {formatRelativeTime(note.updatedAt)}
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      {pinnedNotes.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
            <Pin className="h-3 w-3" />
            Pinned
          </h4>
          <div className={cn(
            viewMode === 'grid' 
              ? 'grid grid-cols-1 gap-3' 
              : 'space-y-0'
          )}>
            {pinnedNotes.map(renderNote)}
          </div>
        </div>
      )}

      {regularNotes.length > 0 && (
        <div>
          {pinnedNotes.length > 0 && (
            <h4 className="text-sm font-medium text-muted-foreground mb-2">
              All Notes
            </h4>
          )}
          <div className={cn(
            viewMode === 'grid' 
              ? 'grid grid-cols-1 gap-3' 
              : 'space-y-0'
          )}>
            {regularNotes.map(renderNote)}
          </div>
        </div>
      )}

      {filteredNotes.length === 0 && (
        <div className="text-center py-8">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            {searchQuery ? 'No notes found' : 'No notes yet'}
          </p>
          <p className="text-sm text-muted-foreground">
            {searchQuery ? 'Try a different search term' : 'Create your first note to get started'}
          </p>
        </div>
      )}
    </div>
  )
}