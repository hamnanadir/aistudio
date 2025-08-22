import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Filter,
  Video,
  Wand2,
  ArrowLeft,
  Play,
  Download,
  Share,
  Clock,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  'All', 'Marketing', 'Ads', 'Tutorials', 'Social Media', 'Corporate', 
  'E-learning', 'Product Demo', 'Testimonials', 'Explainer'
];

const videoTemplates = [
  {
    id: 1,
    title: 'Product Launch Video',
    category: 'Marketing',
    duration: '30s',
    thumbnail: '',
    premium: false,
    views: 1234
  },
  {
    id: 2,
    title: 'Corporate Introduction',
    category: 'Corporate',
    duration: '60s',
    thumbnail: '',
    premium: true,
    views: 856
  },
  {
    id: 3,
    title: 'Social Media Ad',
    category: 'Ads',
    duration: '15s',
    thumbnail: '',
    premium: false,
    views: 2156
  },
  {
    id: 4,
    title: 'Tutorial Template',
    category: 'Tutorials',
    duration: '120s',
    thumbnail: '',
    premium: true,
    views: 743
  },
  {
    id: 5,
    title: 'Instagram Reel',
    category: 'Social Media',
    duration: '30s',
    thumbnail: '',
    premium: false,
    views: 3421
  },
  {
    id: 6,
    title: 'Explainer Video',
    category: 'Explainer',
    duration: '90s',
    thumbnail: '',
    premium: true,
    views: 1876
  }
];

const languages = [
  'English (US)', 'English (UK)', 'Spanish', 'French', 'German', 
  'Italian', 'Portuguese', 'Chinese', 'Japanese', 'Korean'
];

const voiceTones = [
  'Professional', 'Friendly', 'Energetic', 'Calm', 'Authoritative', 'Conversational'
];

export default function VideoGeneration() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English (US)');
  const [selectedTone, setSelectedTone] = useState('Professional');

  const filteredTemplates = videoTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="flex items-center text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-xl font-bold">Video Generation</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search video templates..."
                className="pl-10 w-80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="templates">Video Templates</TabsTrigger>
              <TabsTrigger value="ai-generate">AI Generate Video</TabsTrigger>
            </TabsList>

            <TabsContent value="templates" className="space-y-6">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Video Templates Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="group hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-muted rounded-t-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <Video className="h-12 w-12 text-muted-foreground" />
                      </div>
                      {template.premium && (
                        <Badge className="absolute top-2 right-2 bg-yellow-500 text-yellow-50">
                          Premium
                        </Badge>
                      )}
                      <div className="absolute bottom-2 left-2 flex items-center space-x-1 bg-black/50 text-white text-xs px-2 py-1 rounded">
                        <Clock className="h-3 w-3" />
                        <span>{template.duration}</span>
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="flex space-x-2">
                          <Button size="sm" variant="secondary">
                            <Play className="h-4 w-4 mr-2" />
                            Preview
                          </Button>
                          <Button size="sm" variant="secondary">
                            Use Template
                          </Button>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-1">{template.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{template.category}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <Eye className="h-3 w-3" />
                          <span className="text-sm">{template.views.toLocaleString()}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.duration}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="ai-generate" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wand2 className="h-5 w-5 mr-2" />
                    AI Video Generator
                  </CardTitle>
                  <CardDescription>
                    Create professional videos with AI. Describe your video and customize the settings below.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Video Description
                    </label>
                    <textarea
                      placeholder="e.g., Create a 30-second promotional video for a new fitness app launch with energetic music and modern graphics..."
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      className="w-full min-h-[100px] p-3 border rounded-md resize-none"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Video Length</label>
                      <Select defaultValue="30s">
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15s">15 seconds</SelectItem>
                          <SelectItem value="30s">30 seconds</SelectItem>
                          <SelectItem value="60s">1 minute</SelectItem>
                          <SelectItem value="90s">1.5 minutes</SelectItem>
                          <SelectItem value="120s">2 minutes</SelectItem>
                          <SelectItem value="custom">Custom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Video Format</label>
                      <Select defaultValue="landscape">
                        <SelectTrigger>
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="landscape">Landscape (16:9)</SelectItem>
                          <SelectItem value="square">Square (1:1)</SelectItem>
                          <SelectItem value="portrait">Portrait (9:16)</SelectItem>
                          <SelectItem value="story">Story (9:16)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Voice Language</label>
                      <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map((lang) => (
                            <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Voice Tone</label>
                      <Select value={selectedTone} onValueChange={setSelectedTone}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {voiceTones.map((tone) => (
                            <SelectItem key={tone} value={tone}>{tone}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Additional Options</label>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm">Add Subtitles</Button>
                      <Button variant="outline" size="sm">Background Music</Button>
                      <Button variant="outline" size="sm">Brand Colors</Button>
                      <Button variant="outline" size="sm">Logo Overlay</Button>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-primary text-white">
                    <Wand2 className="h-4 w-4 mr-2" />
                    Generate Video
                  </Button>
                </CardContent>
              </Card>

              {/* AI Generated Results Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle>Generated Videos</CardTitle>
                  <CardDescription>
                    Your AI-generated videos will appear here
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">
                    <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Generate your first AI video to see results here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}