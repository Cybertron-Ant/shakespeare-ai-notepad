import { useState } from "react"
import { motion } from "framer-motion"
import { DashboardLayout } from "../../dashboard/components/DashboardLayout"
import { Button } from "../../../components/ui/button"
import { Textarea } from "../../../components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Badge } from "../../../components/ui/badge"
import { 
  Sparkles, 
  Send, 
  Copy, 
  RefreshCw, 
  Lightbulb, 
  FileText,
  Zap,
  Brain,
  Trash2,
  Download
} from "lucide-react"

interface ChatMessage {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

const mockHistory = [
  {
    id: "1",
    type: "user" as const,
    content: "Help me write a blog post about AI in marketing",
    timestamp: new Date(2024, 9, 10, 14, 30)
  },
  {
    id: "2",
    type: "ai" as const,
    content: "I'd be happy to help you write a blog post about AI in marketing! Here's a comprehensive outline and introduction:\n\n**Title: \"The AI Revolution in Marketing: Transforming Customer Engagement in 2024\"\n\n**Introduction:**\nArtificial Intelligence has evolved from a futuristic concept to an essential tool reshaping how businesses connect with customers. In today's competitive landscape, AI-powered marketing strategies are no longer optional—they're the key to staying relevant and driving meaningful engagement.\n\n**Key sections to cover:**\n1. Personalization at Scale\n2. Predictive Analytics\n3. Automated Content Creation\n4. Customer Journey Optimization\n5. Real-time Decision Making\n\nWould you like me to expand on any of these sections?",
    timestamp: new Date(2024, 9, 10, 14, 31)
  }
]

export function AIWorkspacePage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockHistory)
  const [currentPrompt, setCurrentPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!currentPrompt.trim() || isLoading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: currentPrompt,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setCurrentPrompt("")
    setIsLoading(true)

    // Mock AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `I understand you're asking about: "${currentPrompt}"\n\nHere's a comprehensive response that addresses your question with detailed insights and actionable recommendations. This AI-generated content is designed to be helpful, accurate, and relevant to your specific needs.\n\nWould you like me to elaborate on any particular aspect or help you with a follow-up question?`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
      setIsLoading(false)
    }, 2000)
  }

  const handleCopyMessage = async (content: string) => {
    await navigator.clipboard.writeText(content)
  }

  const handleClearHistory = () => {
    setMessages([])
  }

  const quickPrompts = [
    "Write a compelling product description",
    "Create a social media content calendar",
    "Generate blog post ideas for my industry",
    "Help me improve this email copy",
    "Brainstorm marketing campaign concepts",
    "Write a press release template"
  ]

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Brain className="w-6 h-6 text-primary-600" />
              AI Workspace
            </h1>
            <p className="text-gray-600 mt-1">
              Collaborate with AI to generate ideas, create content, and solve problems
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleClearHistory}>
              <Trash2 className="w-4 h-4 mr-2" />
              Clear History
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Chat
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-3 space-y-4">
            {/* Messages */}
            <Card className="h-96 flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary-500" />
                  AI Conversation
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto space-y-4">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                      <Brain className="w-8 h-8 text-primary-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Start a conversation</h3>
                    <p className="text-gray-600 mb-4">Ask me anything or use one of the quick prompts below</p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[80%] rounded-lg p-3 ${
                        message.type === "user" 
                          ? "bg-primary-500 text-white" 
                          : "bg-gray-100 text-gray-900"
                      }`}>
                        <p className="text-sm leading-relaxed whitespace-pre-line">
                          {message.content}
                        </p>
                        <div className="flex items-center justify-between mt-2 gap-2">
                          <span className={`text-xs ${
                            message.type === "user" ? "text-primary-100" : "text-gray-500"
                          }`}>
                            {message.timestamp.toLocaleTimeString()}
                          </span>
                          <Button
                            size="sm"
                            variant="ghost"
                            className={`h-6 w-6 p-0 ${
                              message.type === "user" 
                                ? "hover:bg-primary-600 text-primary-100" 
                                : "hover:bg-gray-200"
                            }`}
                            onClick={() => handleCopyMessage(message.content)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
                
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-gray-100 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-100" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200" />
                        <span className="text-sm text-gray-600 ml-2">AI is thinking...</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Input Area */}
            <Card>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <Textarea
                    placeholder="Ask AI anything... (e.g., 'Help me write a marketing email' or 'Generate blog post ideas')"
                    value={currentPrompt}
                    onChange={(e) => setCurrentPrompt(e.target.value)}
                    rows={3}
                    className="resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Press Enter to send, Shift+Enter for new line
                    </span>
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!currentPrompt.trim() || isLoading}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Prompts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-4 h-4 text-warning" />
                  Quick Prompts
                </CardTitle>
                <CardDescription>
                  Click to use these common prompts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickPrompts.map((prompt, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-2 whitespace-normal"
                    onClick={() => setCurrentPrompt(prompt)}
                  >
                    <Lightbulb className="w-3 h-3 mr-2 flex-shrink-0" />
                    <span className="text-xs">{prompt}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* AI Capabilities */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-4 h-4 text-primary-500" />
                  AI Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { icon: FileText, label: "Content Creation", desc: "Blog posts, emails, copy" },
                  { icon: Lightbulb, label: "Idea Generation", desc: "Brainstorming and concepts" },
                  { icon: RefreshCw, label: "Text Improvement", desc: "Editing and refinement" },
                  { icon: Sparkles, label: "Creative Writing", desc: "Stories and narratives" }
                ].map((capability, index) => {
                  const Icon = capability.icon
                  return (
                    <div key={index} className="flex items-start gap-2">
                      <Icon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{capability.label}</p>
                        <p className="text-xs text-gray-600">{capability.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Usage Stats */}
            <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-700 mb-1">
                    {messages.filter(m => m.type === "ai").length}
                  </div>
                  <div className="text-xs text-primary-600 mb-2">AI responses today</div>
                  <Badge variant="secondary" className="text-xs">
                    Pro Plan: Unlimited
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}