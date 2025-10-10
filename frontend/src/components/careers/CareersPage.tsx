import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { 
  MapPin, 
  Clock, 
  Users, 
  Briefcase,
  Heart,
  Zap,
  Globe,
  ArrowLeft,
  ExternalLink,
  Star
} from "lucide-react"
import { Link } from "react-router-dom"

const jobOpenings = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    level: "Senior",
    description: "Join our frontend team to build beautiful, responsive user interfaces for our AI-powered note-taking platform.",
    requirements: [
      "5+ years of React/TypeScript experience",
      "Experience with modern CSS frameworks (Tailwind)",
      "Knowledge of state management (Redux/Zustand)",
      "Familiarity with AI/ML interfaces preferred"
    ],
    benefits: ["Competitive salary", "Equity package", "Health insurance", "Remote work"]
  },
  {
    id: 2,
    title: "AI/ML Engineer",
    department: "AI Research",
    location: "San Francisco, CA",
    type: "Full-time", 
    level: "Mid-Senior",
    description: "Help us push the boundaries of AI-powered content generation and natural language processing.",
    requirements: [
      "PhD or Masters in AI/ML/CS",
      "Experience with LLMs and NLP",
      "Python, PyTorch/TensorFlow expertise",
      "Published research in AI conferences preferred"
    ],
    benefits: ["Research budget", "Conference attendance", "Flexible hours", "Top-tier equipment"]
  },
  {
    id: 3,
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    level: "Mid-level",
    description: "Design intuitive and delightful user experiences for our growing suite of AI-powered productivity tools.",
    requirements: [
      "3+ years of product design experience",
      "Proficiency in Figma and design systems",
      "Experience with user research and testing",
      "Portfolio showcasing SaaS product design"
    ],
    benefits: ["Design conference budget", "Latest design tools", "Flexible PTO", "Home office setup"]
  },
  {
    id: 4,
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    level: "Senior",
    description: "Build and maintain scalable infrastructure to support millions of AI-powered interactions daily.",
    requirements: [
      "5+ years of DevOps/SRE experience",
      "Kubernetes, Docker, AWS expertise",
      "Experience with CI/CD pipelines",
      "Monitoring and observability tools"
    ],
    benefits: ["On-call compensation", "Learning budget", "Stock options", "Wellness stipend"]
  }
]

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health, dental, and vision insurance plus wellness stipends"
  },
  {
    icon: Zap,
    title: "Growth & Learning",
    description: "$3,000 annual learning budget for courses, conferences, and books"
  },
  {
    icon: Globe,
    title: "Remote-First",
    description: "Work from anywhere with flexible hours and home office setup budget"
  },
  {
    icon: Users,
    title: "Equity & Ownership",
    description: "Meaningful equity package so you share in our success"
  }
]

export function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container py-6">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Join Our{" "}
              <span className="gradient-text">Mission</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Help us build the future of AI-powered productivity tools. 
              We're looking for passionate individuals who want to make a real impact.
            </p>
          </motion.div>
        </div>
      </header>

      <main className="container py-12">
        {/* Company Culture */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Work With Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're building something special - a team of innovators, creators, and problem-solvers 
              who believe technology should enhance human creativity, not replace it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Open Positions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
            <p className="text-gray-600">
              Join our team and help shape the future of AI-powered productivity
            </p>
          </div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-xl">{job.title}</CardTitle>
                          <Badge variant="secondary">{job.level}</Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {job.department}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.type}
                          </div>
                        </div>
                      </div>
                      <Button className="shrink-0">
                        Apply Now
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4 leading-relaxed">
                      {job.description}
                    </CardDescription>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {job.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="text-sm text-gray-600 flex items-start gap-2">
                              <Star className="w-3 h-3 text-primary-500 mt-0.5 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Benefits:</h4>
                        <ul className="space-y-1">
                          {job.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="text-sm text-gray-600 flex items-start gap-2">
                              <Heart className="w-3 h-3 text-success mt-0.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
            <CardContent className="p-12">
              <h3 className="text-2xl font-bold mb-4">Don't See Your Role?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                We're always looking for exceptional talent. If you're passionate about AI and 
                productivity tools, we'd love to hear from you even if there isn't a perfect match above.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  Send Us Your Resume
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/#contact">Contact Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </main>
    </div>
  )
}