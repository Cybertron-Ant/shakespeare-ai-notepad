import { useUser } from '@clerk/clerk-react'
import { Plus, FileText, Bot, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function Dashboard() {
  const { user } = useUser()

  const stats = [
    {
      title: 'Total Notes',
      value: '24',
      icon: FileText,
      change: '+3 this week',
    },
    {
      title: 'AI Generations',
      value: '156',
      icon: Bot,
      change: '+12 today',
    },
    {
      title: 'Words Written',
      value: '12,847',
      icon: TrendingUp,
      change: '+2,341 this week',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {user?.firstName || 'Writer'}! ✨
          </h1>
          <p className="text-muted-foreground mt-2">
            Ready to create something amazing today?
          </p>
        </div>
        <Button size="lg" className="gap-2">
          <Plus className="h-4 w-4" />
          New Note
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: 'Meeting Notes - Q4 Planning', time: '2 hours ago' },
              { title: 'Blog Post Draft: AI in Writing', time: '1 day ago' },
              { title: 'Project Ideas Brainstorm', time: '2 days ago' },
            ].map((note, i) => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                <div>
                  <p className="font-medium">{note.title}</p>
                  <p className="text-sm text-muted-foreground">{note.time}</p>
                </div>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle>AI Suggestions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-primary/5">
              <div className="flex items-start gap-3">
                <Bot className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Continue your blog post</p>
                  <p className="text-sm text-muted-foreground">
                    I noticed you have an unfinished draft about AI in writing. Would you like me to help you continue?
                  </p>
                  <Button size="sm" variant="outline" className="mt-2">
                    Continue Writing
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 border rounded-lg">
              <div className="flex items-start gap-3">
                <Bot className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Weekly Summary</p>
                  <p className="text-sm text-muted-foreground">
                    Generate a summary of your writing progress this week
                  </p>
                  <Button size="sm" variant="ghost" className="mt-2">
                    Generate Summary
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}