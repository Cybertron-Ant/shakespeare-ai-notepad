import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "../../../components/ui/button"
import { Textarea } from "../../../components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"
import { 
  X, 
  Sparkles, 
  RefreshCw, 
  Tags, 
  Lightbulb,
  FileText,
  Zap,
  Copy,
  Check,
  ArrowRight
} from "lucide-react"

interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
  aiGenerated?: boolean
}

interface AISidebarProps {
  isOpen: boolean
  onClose: () => void
  note: Note
  onNoteUpdate: (note: Note) => void
}

const aiActions = [
  {
    id: "summarize",
    title: "Summarize",
    description: "Create a concise summary of your note",
    icon: FileText,
    color: "blue"
  },
  {
    id: "expand",
    title: "Expand Ideas",
    description: "Generate additional content and ideas",
    icon: Lightbulb,
    color: "yellow"
  },
  {
    id: "rewrite",
    title: "Improve Writing",
    description: "Enhance clarity and tone",
    icon: RefreshCw,
    color: "green"
  },
  {
    id: "tags",
    title: "Suggest Tags",
    description: "Auto-generate relevant tags",
    icon: Tags,
    color: "purple"
  }
]

export function AISidebar({ isOpen, onClose, note, onNoteUpdate }: AISidebarProps) {
  const [activeAction, setActiveAction] = useState<string | null>(null)
  const [customPrompt, setCustomPrompt] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copiedText, setCopiedText] = useState("")

  const handleAIAction = async (actionId: string) => {
    setIsLoading(true)
    setActiveAction(actionId)
    
    // Mock AI responses
    const mockResponses = {
      summarize: "This note explores AI-powered marketing strategies, focusing on personalization, predictive analytics, and automated content generation. Key next steps include research, competitor analysis, roadmap development, and budget planning.",
      expand: "Additional considerations for AI marketing implementation:\n\n• Customer segmentation using machine learning\n• Real-time personalization engines\n• Automated A/B testing frameworks\n• Cross-channel attribution modeling\n• Predictive customer lifetime value\n• Dynamic pricing optimization\n• Chatbot integration strategies",
      rewrite: "Artificial intelligence presents transformative opportunities for modern marketing strategies. By leveraging personalization algorithms, predictive analytics, and automated content generation, organizations can achieve substantial improvements in conversion rates—studies indicate up to 40% enhancement when properly implemented.\n\nStrategic implementation requires systematic planning across four key phases: comprehensive tool research, competitive landscape analysis, detailed roadmap development, and precise budget allocation.",
      tags: "marketing, ai, strategy, personalization, analytics, automation, roi, implementation, planning"
    }

    // Simulate API delay
    setTimeout(() => {
      setAiResponse(mockResponses[actionId as keyof typeof mockResponses] || "AI response generated successfully!")
      setIsLoading(false)
    }, 2000)
  }

  const handleCustomPrompt = async () => {
    if (!customPrompt.trim()) return
    
    setIsLoading(true)
    setActiveAction("custom")
    
    setTimeout(() => {
      setAiResponse(`Based on your prompt "${customPrompt}", here's an AI-generated response that addresses your specific request about the note content.`)
      setIsLoading(false)
    }, 2000)
  }

  const handleCopyText = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(""), 2000)
  }

  const handleInsertText = (text: string) => {
    const updatedContent = note.content + (note.content ? "\n\n" : "") + text
    onNoteUpdate({ ...note, content: updatedContent, aiGenerated: true })
    setAiResponse("")
    setActiveAction(null)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: 320 }}
          animate={{ x: 0 }}
          exit={{ x: 320 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-200 shadow-xl z-50 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h2 className="font-semibold text-gray-900">AI Assistant</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Quick Actions */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                {aiActions.map((action) => {
                  const Icon = action.icon
                  const isActive = activeAction === action.id
                  return (
                    <Button
                      key={action.id}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      className="h-auto p-3 flex flex-col items-start gap-1"
                      onClick={() => handleAIAction(action.id)}
                      disabled={isLoading}
                    >
                      <div className="flex items-center gap-1 w-full">
                        <Icon className="w-3 h-3" />
                        <span className="text-xs font-medium">{action.title}</span>
                      </div>
                      <span className="text-xs text-left opacity-70 leading-tight">
                        {action.description}
                      </span>
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* Custom Prompt */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Custom Request</h3>
              <div className="space-y-2">
                <Textarea
                  placeholder="Ask AI anything about your note..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={3}
                  className="text-sm"
                />
                <Button
                  size="sm"
                  className="w-full"
                  onClick={handleCustomPrompt}
                  disabled={isLoading || !customPrompt.trim()}
                >
                  <Zap className="w-3 h-3 mr-1" />
                  Generate Response
                </Button>
              </div>
            </div>

            {/* AI Response */}
            {(isLoading || aiResponse) && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary-500" />
                    AI Response
                    {isLoading && (
                      <div className="w-3 h-3 border border-primary-500 border-t-transparent rounded-full animate-spin ml-auto" />
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {isLoading ? (
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded animate-pulse" />
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-4/5" />
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-3/5" />
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {aiResponse}
                      </p>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleCopyText(aiResponse)}
                          className="flex-1"
                        >
                          {copiedText === aiResponse ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 mr-1" />
                              Copy
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleInsertText(aiResponse)}
                          className="flex-1"
                        >
                          <ArrowRight className="w-3 h-3 mr-1" />
                          Insert
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            <Card className="bg-primary-50 border-primary-200">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-primary-900 mb-1">Pro Tip</p>
                    <p className="text-xs text-primary-700 leading-relaxed">
                      Select text in your note and use AI actions for more targeted assistance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}