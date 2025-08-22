import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Search, 
  Bell, 
  Settings, 
  Plus, 
  Video, 
  Calendar,
  BarChart3,
  Folder,
  Users,
  Image,
  Wand2,
  Play,
  TrendingUp,
  Eye,
  MousePointer,
  LogOut
} from 'lucide-react';

const quickActions = [
  { 
    title: 'Create Post', 
    description: 'Design social media posts',
    icon: Image,
    color: 'bg-blue-500'
  },
  { 
    title: 'Generate Video', 
    description: 'AI-powered video creation',
    icon: Video,
    color: 'bg-purple-500'
  },
  { 
    title: 'Schedule Post', 
    description: 'Plan your content',
    icon: Calendar,
    color: 'bg-green-500'
  }
];

const recentProjects = [
  { id: 1, title: 'Summer Sale Campaign', type: 'design', thumbnail: '', date: '2 hours ago' },
  { id: 2, title: 'Product Demo Video', type: 'video', thumbnail: '', date: '1 day ago' },
  { id: 3, title: 'Instagram Stories', type: 'design', thumbnail: '', date: '2 days ago' },
  { id: 4, title: 'Company Presentation', type: 'design', thumbnail: '', date: '3 days ago' },
  { id: 5, title: 'TikTok Ad Campaign', type: 'video', thumbnail: '', date: '1 week ago' }
];

const stats = [
  { label: 'Posts Created', value: '24', icon: Image, change: '+12%' },
  { label: 'Total Reach', value: '45.2K', icon: Eye, change: '+8%' },
  { label: 'Engagement', value: '3.4K', icon: MousePointer, change: '+15%' },
  { label: 'Videos Generated', value: '12', icon: Play, change: '+20%' }
];

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Top Navigation */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              AI Design Studio
            </h1>
            <div className="hidden md:block relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search projects, templates..."
                className="pl-10 w-80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <Avatar>
                <AvatarFallback>
                  {user.email?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button variant="ghost" onClick={signOut} size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-background border-r min-h-[calc(100vh-4rem)] p-4">
          <nav className="space-y-2">
            <Button variant="ghost" className="w-full justify-start">
              <BarChart3 className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Image className="mr-2 h-4 w-4" />
              Content & Design
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Video className="mr-2 h-4 w-4" />
              Video Generation
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Wand2 className="mr-2 h-4 w-4" />
              AI Automation
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Social Media Management
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <TrendingUp className="mr-2 h-4 w-4" />
              Analytics
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Folder className="mr-2 h-4 w-4" />
              Media Library
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Team & Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Section */}
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold">Welcome back!</h2>
                <p className="text-muted-foreground">
                  Ready to create amazing content with AI?
                </p>
              </div>
              <Button className="bg-gradient-primary text-white">
                <Plus className="mr-2 h-4 w-4" />
                New Project
              </Button>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Jump right into creating your next masterpiece
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {quickActions.map((action) => (
                    <Button
                      key={action.title}
                      variant="outline"
                      className="h-24 flex-col space-y-2 hover:bg-muted/50"
                    >
                      <div className={`p-2 rounded-lg ${action.color}`}>
                        <action.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{action.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {action.description}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {stat.label}
                        </p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className="text-xs text-green-600 flex items-center mt-1">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {stat.change}
                        </p>
                      </div>
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Projects */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Projects</CardTitle>
                <CardDescription>
                  Continue working on your latest creations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProjects.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center space-x-4 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer"
                    >
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                        {project.type === 'video' ? (
                          <Video className="h-5 w-5 text-muted-foreground" />
                        ) : (
                          <Image className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{project.title}</h4>
                        <p className="text-sm text-muted-foreground">{project.date}</p>
                      </div>
                      <Badge variant={project.type === 'video' ? 'default' : 'secondary'}>
                        {project.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}