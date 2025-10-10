import { useState, useEffect } from 'react'
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Quote, 
  Code, 
  Save,
  Bot,
  Share,
  MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface NoteEditorProps {
  noteId: string
}

export function NoteEditor({ noteId }: NoteEditorProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  // Mock data - replace with real data fetching
  useEffect(() => {
    // Simulate loading note data
    const mockNote = {
      '1': {
        title: 'Meeting Notes - Q4 Planning',
        content: `# Q4 Planning Meeting

## Attendees
- John Smith (CEO)
- Sarah Johnson (CTO)
- Mike Davis (Head of Product)

## Key Discussion Points

### Budget Allocation
- Engineering: 40%
- Marketing: 30%
- Operations: 20%
- R&D: 10%

### Team Restructuring
We discussed the need to expand our engineering team by 3 developers and add a new product manager.

### Goals for Q4
1. Launch the new AI features
2. Improve user retention by 15%
3. Expand to 2 new markets

## Action Items
- [ ] Sarah to hire 3 new developers by end of month
- [ ] Mike to create product roadmap for Q4
- [ ] John to finalize marketing budget

## Next Meeting
Scheduled for next Friday at 2 PM.`
      },
      '2': {
        title: 'Blog Post Draft: AI in Writing',
        content: `# The Future of AI in Creative Writing

Artificial intelligence is revolutionizing the way we approach creative writing. From generating ideas to polishing prose, AI tools are becoming indispensable companions for writers of all levels.

## The Current Landscape

Today's AI writing tools can:
- Generate content ideas
- Suggest improvements to existing text
- Help overcome writer's block
- Provide grammar and style corrections

## Looking Ahead

The future promises even more sophisticated AI capabilities:
- Personalized writing styles
- Real-time collaboration
- Advanced content analysis
- Emotional intelligence in text

*This is still a draft - need to add more examples and research.*`
      },
      '3': {
        title: 'Project Ideas Brainstorm',
        content: `# Project Ideas for 2024

## Mobile Applications
1. **AI Note-taking App**
   - Voice-to-text with AI summarization
   - Smart categorization
   - Cross-platform sync

2. **Habit Tracker with AI Insights**
   - Personalized recommendations
   - Progress predictions
   - Social features

## Web Applications
1. **Collaborative Writing Platform**
   - Real-time editing
   - AI writing assistance
   - Version control

2. **AI-Powered Learning Management System**
   - Adaptive learning paths
   - Automated assessment
   - Progress analytics

## Research Projects
- Natural language processing improvements
- Machine learning model optimization
- User experience studies

*Need to prioritize and create detailed specs for top 3 ideas.*`
      }
    }

    const note = mockNote[noteId as keyof typeof mockNote]
    if (note) {
      setTitle(note.title)
      setContent(note.content)
    }
  }, [noteId])

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  const formatButtons = [
    { icon: Bold, label: 'Bold', shortcut: 'Ctrl+B' },
    { icon: Italic, label: 'Italic', shortcut: 'Ctrl+I' },
    { icon: Underline, label: 'Underline', shortcut: 'Ctrl+U' },
    { icon: List, label: 'Bullet List' },
    { icon: ListOrdered, label: 'Numbered List' },
    { icon: Quote, label: 'Quote' },
    { icon: Code, label: 'Code' },
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Editor Header */}
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between mb-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="text-lg font-medium border-none bg-transparent p-0 focus-visible:ring-0"
          />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2">
              <Bot className="h-4 w-4" />
              AI Assist
            </Button>
            <Button variant="ghost" size="sm">
              <Share className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            <Button 
              onClick={handleSave}
              disabled={isSaving}
              size="sm"
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>

        {/* Formatting Toolbar */}
        <div className="flex items-center gap-1">
          {formatButtons.map((button, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              title={button.label + (button.shortcut ? ` (${button.shortcut})` : '')}
            >
              <button.icon className="h-4 w-4" />
            </Button>
          ))}
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 p-4">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing..."
          className="min-h-full resize-none border-none bg-transparent p-0 focus-visible:ring-0 text-base leading-relaxed"
        />
      </div>

      {/* Status Bar */}
      <div className="border-t bg-muted/50 px-4 py-2 text-xs text-muted-foreground flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span>{content.split(' ').filter(word => word.length > 0).length} words</span>
          <span>{content.length} characters</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Last saved: 2 minutes ago</span>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}