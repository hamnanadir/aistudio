import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter,
  Grid3X3,
  Image,
  Wand2,
  ArrowLeft,
  Edit,
  Download,
  Share,
  Heart,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  'All', 'Business', 'Corporate', 'Finance', 'Education', 'Real Estate', 
  'Marketing', 'Social Media', 'E-commerce', 'Non-profit', 'Healthcare'
];

const templates = [
  {
    id: 1,
    title: 'Modern Business Card',
    category: 'Business',
    thumbnail: '',
    premium: false,
    rating: 4.8,
    likes: 234
  },
  {
    id: 2,
    title: 'Corporate Presentation',
    category: 'Corporate',
    thumbnail: '',
    premium: true,
    rating: 4.9,
    likes: 189
  },
  {
    id: 3,
    title: 'Instagram Post Template',
    category: 'Social Media',
    thumbnail: '',
    premium: false,
    rating: 4.7,
    likes: 456
  },
  {
    id: 4,
    title: 'Real Estate Flyer',
    category: 'Real Estate',
    thumbnail: '',
    premium: true,
    rating: 4.6,
    likes: 123
  },
  {
    id: 5,
    title: 'Educational Infographic',
    category: 'Education',
    thumbnail: '',
    premium: false,
    rating: 4.8,
    likes: 287
  },
  {
    id: 6,
    title: 'Finance Dashboard',
    category: 'Finance',
    thumbnail: '',
    premium: true,
    rating: 4.9,
    likes: 156
  }
];

export default function ContentDesign() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [aiPrompt, setAiPrompt] = useState('');

  const filteredTemplates = templates.filter(template => {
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
            <h1 className="text-xl font-bold">Content & Design</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search templates..."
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
              <TabsTrigger value="templates">Browse Templates</TabsTrigger>
              <TabsTrigger value="ai-generate">AI Generate</TabsTrigger>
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

              {/* Templates Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="group hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] bg-muted rounded-t-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <Image className="h-12 w-12 text-muted-foreground" />
                      </div>
                      {template.premium && (
                        <Badge className="absolute top-2 right-2 bg-yellow-500 text-yellow-50">
                          <Star className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="flex space-x-2">
                          <Button size="sm" variant="secondary">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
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
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{template.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <Heart className="h-3 w-3" />
                          <span className="text-sm">{template.likes}</span>
                        </div>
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
                    AI Design Generator
                  </CardTitle>
                  <CardDescription>
                    Describe what you want to create and let AI generate multiple design options for you
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Describe your design
                    </label>
                    <Input
                      placeholder="e.g., Modern Instagram post for a coffee shop promotion with warm colors..."
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                  
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <label className="text-sm font-medium">Style</label>
                      <select className="w-full mt-1 p-2 border rounded-md">
                        <option>Modern</option>
                        <option>Minimalist</option>
                        <option>Bold & Colorful</option>
                        <option>Professional</option>
                        <option>Creative</option>
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium">Format</label>
                      <select className="w-full mt-1 p-2 border rounded-md">
                        <option>Instagram Post (1080x1080)</option>
                        <option>Instagram Story (1080x1920)</option>
                        <option>Facebook Post (1200x630)</option>
                        <option>LinkedIn Post (1200x627)</option>
                        <option>Custom Size</option>
                      </select>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-primary text-white">
                    <Wand2 className="h-4 w-4 mr-2" />
                    Generate Designs
                  </Button>
                </CardContent>
              </Card>

              {/* AI Generated Results Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle>Generated Designs</CardTitle>
                  <CardDescription>
                    Your AI-generated designs will appear here
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">
                    <Wand2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Generate your first AI design to see results here</p>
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