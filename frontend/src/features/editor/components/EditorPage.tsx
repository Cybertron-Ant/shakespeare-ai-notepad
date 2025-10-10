import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Textarea } from "../../../components/ui/textarea"
import { Badge } from "../../../components/ui/badge"
import { 
  ArrowLeft, 
  Save, 
  Share, 
  MoreHorizontal, 
  Sparkles, 
  Brain,
  Tags,
  FileText,
  Clock
} from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { AISidebar } from "./AISidebar"
import { formatRelativeTime } from "../../../lib/utils"

interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
  aiGenerated?: boolean
}

// Mock note data
const mockNote: Note = {
  id: "1",
  title: "AI-Powered Marketing Strategy",
  content: "Exploring how artificial intelligence can revolutionize our marketing approach. Key areas include personalization, predictive analytics, and automated content generation.\n\nThe potential ROI could be significant, with studies showing up to 40% improvement in conversion rates when AI is properly implemented.\n\nNext steps:\n1. Research current AI marketing tools\n2. Analyze competitor strategies\n3. Develop implementation roadmap\n4. Calculate budget requirements",
  tags: ["marketing", "ai", "strategy"],
  createdAt: new Date(2024, 9, 8),
  updatedAt: new Date(2024, 9, 10),
  aiGenerated: true
}

export function EditorPage() {
  const { noteId } = useParams()
  const [note, setNote] = useState<Note>({
    id: "",
    title: "",
    content: "",
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date()
  })
  const [isAISidebarOpen, setIsAISidebarOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  const isNewNote = !noteId

  // Load note data when noteId changes
  useEffect(() => {
    if (noteId) {
      // In a real app, this would be an API call to fetch the note by ID
      // For now, we'll use the mock note data
      setNote(mockNote)
      setLastSaved(null) // Reset last saved when loading different note
    } else {
      // Create new empty note
      setNote({
        id: "",
        title: "",
        content: "",
        tags: [],
        createdAt: new Date(),
        updatedAt: new Date()
      })
      setLastSaved(null)
    }
  }, [noteId])

  // Helper function to count words properly
  const getWordCount = (text: string): number => {
    const trimmed = text.trim()
    if (!trimmed) return 0
    return trimmed.split(/\s+/).length
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Mock save operation
    setTimeout(() => {
      setIsSaving(false)
      setLastSaved(new Date())
      setNote(prev => ({ ...prev, updatedAt: new Date() }))
    }, 1000)
  }

  const handleTitleChange = (value: string) => {
    setNote(prev => ({ ...prev, title: value }))
  }

  const handleContentChange = (value: string) => {
    setNote(prev => ({ ...prev, content: value }))
  }

  const handleAddTag = (tag: string) => {
    if (tag && !note.tags.includes(tag)) {
      setNote(prev => ({ ...prev, tags: [...prev.tags, tag] }))
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setNote(prev => ({ 
      ...prev, 
      tags: prev.tags.filter(tag => tag !== tagToRemove) 
    }))
  }

  const handleTagKeyDown = (e: React.KeyboardEvent, tag: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleRemoveTag(tag)
    }
  }

  const handleAddTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const value = e.currentTarget.value.trim()
      if (value) {
        handleAddTag(value)
        e.currentTarget.value = ''
      }
    }
  }

  // Auto-save effect (mock)
  useEffect(() => {
    if (!isNewNote && (note.title || note.content)) {
      const timer = setTimeout(() => {
        const now = new Date()
        // Update note's updatedAt timestamp
        setNote(prev => ({ ...prev, updatedAt: now }))
        // Update last saved indicator
        setLastSaved(now)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [note.title, note.content, isNewNote])

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Editor */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard"
                className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
              
              <div className="h-6 w-px bg-gray-300" />
              
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {isNewNote ? "New Note" : "Editing Note"}
                </span>
                {note.aiGenerated && (
                  <Badge variant="secondary" className="text-xs">
                    <Sparkles className="w-3 h-3 mr-1" />
                    AI Enhanced
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {lastSaved && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  Saved {formatRelativeTime(lastSaved)}
                </div>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAISidebarOpen(!isAISidebarOpen)}
                className={isAISidebarOpen ? "bg-primary-50 text-primary-600" : ""}
              >
                <Brain className="w-4 h-4 mr-2" />
                AI Assistant
              </Button>
              
              <Button variant="outline" size="sm">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              
              <Button 
                size="sm" 
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
              
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Editor Content */}
        <div className="flex-1 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            {/* Title */}
            <div>
              <Input
                type="text"
                placeholder="Enter note title..."
                value={note.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="text-2xl font-bold border-0 px-0 py-2 focus:ring-0 placeholder:text-gray-400"
                style={{ fontSize: '2rem', lineHeight: '2.5rem' }}
              />
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap">
              <Tags className="w-4 h-4 text-gray-400" />
              <span id="tags-label" className="sr-only">Tags for this note</span>
              {note.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="cursor-pointer hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
                  onClick={() => handleRemoveTag(tag)}
                  onKeyDown={(e) => handleTagKeyDown(e, tag)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Remove tag ${tag}`}
                >
                  {tag} ×
                </Badge>
              ))}
              <label htmlFor="tag-input" className="sr-only">
                Add a new tag
              </label>
              <input
                id="tag-input"
                type="text"
                placeholder="Add tag..."
                className="text-sm bg-transparent border-0 outline-0 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 rounded px-1"
                onKeyDown={handleAddTagKeyDown}
                aria-describedby="tags-label"
              />
            </div>

            {/* Content */}
            <div className="min-h-96">
              <Textarea
                placeholder="Start writing your note..."
                value={note.content}
                onChange={(e) => handleContentChange(e.target.value)}
                className="min-h-96 text-base leading-relaxed border-0 px-0 py-0 focus:ring-0 resize-none"
                style={{ minHeight: '24rem' }}
              />
            </div>

            {/* Metadata */}
            {!isNewNote && (
              <div className="text-xs text-gray-500 border-t border-gray-200 pt-4">
                Created {formatRelativeTime(note.createdAt)} • 
                Last updated {formatRelativeTime(note.updatedAt)} • 
                {getWordCount(note.content)} words
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* AI Sidebar */}
      <AISidebar 
        isOpen={isAISidebarOpen}
        onClose={() => setIsAISidebarOpen(false)}
        note={note}
        onNoteUpdate={setNote}
      />
    </div>
  )
}