import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { 
  Target, 
  Users, 
  Lightbulb, 
  Award,
  Sparkles,
  Heart,
  Globe,
  Zap
} from "lucide-react"

export function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To democratize intelligent writing by making AI-powered note-taking accessible to everyone, from students to professionals.",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We're constantly pushing the boundaries of what's possible with AI to create tools that truly enhance human creativity.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Our product evolves based on real user feedback and needs, ensuring we build features that matter most to our community.",
      gradient: "from-pink-500 to-red-600"
    },
    {
      icon: Heart,
      title: "User-Centric Design",
      description: "Every feature is designed with the user experience in mind, prioritizing simplicity and effectiveness over complexity.",
      gradient: "from-red-500 to-orange-600"
    }
  ]

  const stats = [
    { icon: Users, number: "10,000+", label: "Active Users" },
    { icon: Globe, number: "50+", label: "Countries" },
    { icon: Zap, number: "1M+", label: "AI Interactions" },
    { icon: Award, number: "4.9/5", label: "User Rating" }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About{" "}
            <span className="gradient-text">Shakespear AI</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to revolutionize how people capture, organize, and enhance their ideas 
            through the power of artificial intelligence.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">Our Story</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in 2024 by a team of AI researchers and productivity enthusiasts, 
                Shakespear AI was born from a simple observation: traditional note-taking 
                tools hadn't evolved with the times.
              </p>
              <p>
                We saw an opportunity to combine cutting-edge AI technology with intuitive 
                design to create a note-taking experience that doesn't just store your thoughts—it 
                helps you think better.
              </p>
              <p>
                Today, we're proud to serve thousands of writers, researchers, students, and 
                professionals who rely on Shakespear AI to enhance their productivity and creativity.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <Icon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-primary-700">{stat.number}</div>
                      <div className="text-sm text-primary-600">{stat.label}</div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold mb-4">Our Values</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            These core principles guide everything we do, from product development to customer support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardHeader className="pb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${value.gradient} p-3 mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-12">
            <Sparkles className="w-12 h-12 text-primary-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">Join Our Journey</h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              We're always looking for passionate individuals who share our vision of making 
              AI-powered productivity tools accessible to everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Get In Touch
              </a>
              <a 
                href="/careers" 
                className="inline-flex items-center justify-center px-6 py-3 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
              >
                View Careers
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}