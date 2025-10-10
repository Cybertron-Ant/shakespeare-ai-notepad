import { useState } from "react"
import { motion } from "framer-motion"
import { DashboardLayout } from "./DashboardLayout"
import { NoteCard } from "./NoteCard"
import { Button } from "../../../components/ui/button"
import { Badge } from "../../../components/ui/badge"
import { Plus, Filter, Grid, List, Sparkles, TrendingUp } from "lucide-react"
import { useNavigate } from "react-router-dom"

// Mock data - in real app, this would come from your state management/API
const mockNotes = [
  {
    id: "1",
    title: "AI-Powered Marketing Strategy",
    content: "Exploring how artificial intelligence can revolutionize our marketing approach. Key areas include personalization, predictive analytics, and automated content generation. The potential ROI could be significant...",
    tags: ["marketing", "ai", "strategy"],
    createdAt: new Date(2024, 9, 8),
    updatedAt: new Date(2024, 9, 10),
    aiGenerated: true
  },
  {
    id: "2",
    title: "Meeting Notes - Product Roadmap Q4",
    content: "Discussed upcoming features for Q4 release. Priority items include user dashboard improvements, mobile app optimization, and new integrations with third-party tools...",
    tags: ["meeting", "product", "roadmap"],
    createdAt: new Date(2024, 9, 9),
    updatedAt: new Date(2024, 9, 9),
  },
  {
    id: "3",
    title: "Research: Competitor Analysis",
    content: "Comprehensive analysis of key competitors in the note-taking space. Notion leads with 20M+ users, Evernote declining but still strong in enterprise...",
    tags: ["research", "competitors", "analysis"],
    createdAt: new Date(2024, 9, 7),
    updatedAt: new Date(2024, 9, 8),
  },
  {
    id: "4",
    title: "Blog Post Ideas",
    content: "1. The Future of AI in Content Creation\n2. 10 Productivity Tips for Remote Workers\n3. How to Build a Personal Knowledge Base\n4. The Psychology of Note-Taking",
    tags: ["blog", "ideas", "content"],
    createdAt: new Date(2024, 9, 6),
    updatedAt: new Date(2024, 9, 7),
  },
  {
    id: "5",
    title: "User Feedback Summary",
    content: "Compiled feedback from 50+ user interviews. Main pain points: search functionality needs improvement, mobile app is slow, users want better collaboration features...",
    tags: ["feedback", "users", "research"],
    createdAt: new Date(2024, 9, 5),
    updatedAt: new Date(2024, 9, 6),
    aiGenerated: true
  },
  {
    id: "6",
    title: "Technical Architecture Notes",
    content: "System design for the new AI features. Using microservices architecture with React frontend, Node.js backend, and PostgreSQL database. AI services will be separate...",
    tags: ["technical", "architecture", "ai"],
    createdAt: new Date(2024, 9, 4),
    updatedAt: new Date(2024, 9, 5),
  }
]

const filterTags = ["all", "ai", "marketing", "research", "technical", "meeting"]

export function DashboardPage() {
  const [selectedTag, setSelectedTag] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const navigate = useNavigate()

  const filteredNotes = selectedTag === "all" 
    ? mockNotes 
    : mockNotes.filter(note => note.tags.includes(selectedTag))

  const handleNoteClick = (noteId: string) => {
    navigate(`/editor/${noteId}`)
  }

  const handleCreateNote = () => {
    navigate("/editor")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Your Notes</h1>
            <p className="text-gray-600 mt-1">
              {filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"} 
              {selectedTag !== "all" && ` tagged with "${selectedTag}"`}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white rounded-lg border border-gray-200 p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
            
            <Button onClick={handleCreateNote}>
              <Plus className="w-4 h-4 mr-2" />
              New Note
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg border border-gray-200 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{mockNotes.length}</p>
                <p className="text-sm text-gray-600">Total Notes</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-lg border border-gray-200 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mockNotes.filter(n => n.aiGenerated).length}
                </p>
                <p className="text-sm text-gray-600">AI Enhanced</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-lg border border-gray-200 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <Filter className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(mockNotes.flatMap(n => n.tags)).size}
                </p>
                <p className="text-sm text-gray-600">Unique Tags</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-gray-700">Filter by tag:</span>
          {filterTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTag === tag ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary-50 transition-colors capitalize"
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Notes Grid/List */}
        {filteredNotes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No notes found</h3>
            <p className="text-gray-600 mb-6">
              {selectedTag === "all" 
                ? "Get started by creating your first note"
                : `No notes found with the tag "${selectedTag}"`
              }
            </p>
            <Button onClick={handleCreateNote}>
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Note
            </Button>
          </motion.div>
        ) : (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }>
            {filteredNotes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <NoteCard 
                  note={note} 
                  onClick={() => handleNoteClick(note.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}