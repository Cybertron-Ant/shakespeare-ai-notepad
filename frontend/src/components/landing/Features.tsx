import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { 
  Sparkles, 
  Search, 
  Zap, 
  Brain, 
  RefreshCw,
  Tags
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI Content Generation",
    description: "Transform your ideas into polished content with advanced AI assistance. Generate, expand, and refine your thoughts effortlessly.",
    gradient: "from-blue-500 to-purple-600"
  },
  {
    icon: Sparkles,
    title: "Intelligent Summarization",
    description: "Automatically condense lengthy notes into concise, actionable summaries that capture the essence of your content.",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    icon: RefreshCw,
    title: "Smart Rewriting",
    description: "Adjust tone, clarity, and style with AI-powered rewriting. Make your content professional, casual, or anything in between.",
    gradient: "from-pink-500 to-red-600"
  },
  {
    icon: Tags,
    title: "Auto-Tagging",
    description: "Let AI automatically categorize and tag your notes for effortless organization and lightning-fast retrieval.",
    gradient: "from-red-500 to-orange-600"
  },
  {
    icon: Search,
    title: "Semantic Search",
    description: "Find notes by meaning, not just keywords. Our AI understands context and helps you discover relevant content instantly.",
    gradient: "from-orange-500 to-yellow-600"
  },
  {
    icon: Zap,
    title: "Real-time Collaboration",
    description: "Work seamlessly with your team. Share ideas, collaborate on notes, and build knowledge together in real-time.",
    gradient: "from-yellow-500 to-green-600"
  }
]

export function Features() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Supercharge Your{" "}
            <span className="gradient-text">Writing Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of note-taking with AI-powered features designed 
            to enhance creativity, boost productivity, and streamline your workflow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="pb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold group-hover:text-primary-600 transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {[
            { number: "10K+", label: "Active Users" },
            { number: "1M+", label: "Notes Created" },
            { number: "99.9%", label: "Uptime" },
            { number: "4.9/5", label: "User Rating" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}