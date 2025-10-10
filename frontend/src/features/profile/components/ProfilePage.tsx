import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DashboardLayout } from "../../dashboard/components/DashboardLayout"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { Badge } from "../../../components/ui/badge"
import { 
  User, 
  Calendar, 
  Settings, 
  Bell,
  Shield,
  CreditCard,
  Download,
  Upload,
  Moon,
  Sun,
  Palette,
  Save,
  Crown,
  Zap,
  FileText
} from "lucide-react"

export function ProfilePage() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: true
  })
  const [isSaving, setIsSaving] = useState(false)
  
  // Profile form state
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [bio, setBio] = useState("")
  const [writeStyle, setWriteStyle] = useState("professional")

  // Initialize profile data (in real app, this would come from props/API)
  useEffect(() => {
    setFirstName("John")
    setLastName("Doe")
    setEmail("john@example.com")
    setBio("Content creator and AI enthusiast")
    setWriteStyle("professional")
  }, [])

  // Calculate next billing date (one month from today)
  const getNextBillingDate = () => {
    const today = new Date()
    const nextBilling = new Date(today)
    nextBilling.setMonth(today.getMonth() + 1)
    
    return nextBilling.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Collect form data
    const profileData = {
      firstName,
      lastName,
      email,
      bio,
      preferences: {
        isDarkMode,
        notifications,
        writeStyle
      }
    }
    
    // Mock save operation - in real app, this would be an API call
    console.log("Saving profile data:", profileData)
    
    setTimeout(() => {
      setIsSaving(false)
      // In real app, you might show a success toast here
    }, 1000)
  }

  const stats = [
    { label: "Notes Created", value: "127", icon: User },
    { label: "AI Interactions", value: "1,234", icon: Zap },
    { label: "Days Active", value: "45", icon: Calendar },
    { label: "Words Written", value: "25.6K", icon: FileText }
  ]

  // Apply dark mode to document root when isDarkMode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    
    // Cleanup on unmount
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Profile & Settings</h1>
            <p className="text-gray-600 mt-1">
              Manage your account preferences and view your activity
            </p>
          </div>
          
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Profile Information
                </CardTitle>
                <CardDescription>
                  Update your personal information and profile picture
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="/avatars/user.jpg" alt="Profile" />
                    <AvatarFallback className="bg-primary-100 text-primary-600 text-xl font-semibold">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Photo
                    </Button>
                    <p className="text-xs text-gray-500">
                      JPG, PNG or GIF. Max size 2MB.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      First Name
                    </label>
                    <Input 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Last Name
                    </label>
                    <Input 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Email Address
                  </label>
                  <Input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Bio
                  </label>
                  <Input 
                    placeholder="Tell us about yourself..." 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Preferences
                </CardTitle>
                <CardDescription>
                  Customize your app experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-sm text-gray-600">Switch to dark theme</p>
                    </div>
                  </div>
                  <Button
                    variant={isDarkMode ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsDarkMode(!isDarkMode)}
                  >
                    {isDarkMode ? "On" : "Off"}
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Palette className="w-4 h-4" />
                    <div>
                      <p className="font-medium">AI Writing Style</p>
                      <p className="text-sm text-gray-600">Default tone for AI responses</p>
                    </div>
                  </div>
                  <select 
                    className="px-3 py-1 border border-gray-300 rounded text-sm"
                    value={writeStyle}
                    onChange={(e) => setWriteStyle(e.target.value)}
                  >
                    <option value="professional">Professional</option>
                    <option value="casual">Casual</option>
                    <option value="creative">Creative</option>
                    <option value="technical">Technical</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications
                </CardTitle>
                <CardDescription>
                  Choose what notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries({
                  email: "Email notifications for important updates",
                  push: "Push notifications on mobile devices",
                  marketing: "Marketing emails and product updates"
                }).map(([key, description]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium capitalize">{key} Notifications</p>
                      <p className="text-sm text-gray-600">{description}</p>
                    </div>
                    <Button
                      variant={notifications[key as keyof typeof notifications] ? "default" : "outline"}
                      size="sm"
                      onClick={() => setNotifications(prev => ({
                        ...prev,
                        [key]: !prev[key as keyof typeof notifications]
                      }))}
                    >
                      {notifications[key as keyof typeof notifications] ? "On" : "Off"}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscription */}
            <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary-700">
                  <Crown className="w-5 h-5" />
                  Pro Plan
                </CardTitle>
                <CardDescription className="text-primary-600">
                  Your current subscription
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-700">$12/month</div>
                  <div className="text-sm text-primary-600">Next billing: {getNextBillingDate()}</div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Unlimited notes</span>
                    <Badge variant="secondary">✓</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>AI features</span>
                    <Badge variant="secondary">✓</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Priority support</span>
                    <Badge variant="secondary">✓</Badge>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="w-full">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Manage Billing
                </Button>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Your Activity</CardTitle>
                <CardDescription>
                  Your usage statistics this month
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{stat.label}</span>
                      </div>
                      <span className="font-semibold">{stat.value}</span>
                    </motion.div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Data Export */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Data & Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <p className="text-xs text-gray-500">
                  Download all your notes and data in JSON format
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}