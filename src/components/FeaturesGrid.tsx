import { Card } from "@/components/ui/card";
import { 
  Palette, 
  Video, 
  Zap, 
  Calendar,
  BarChart3,
  Users
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Content & Design Creation",
    description: "Unlimited social media designs with AI-powered templates, content writing, and logo generation.",
    items: ["Social media post designs", "Ready-to-use templates", "AI content writing", "Logo & branding generator"]
  },
  {
    icon: Video,
    title: "Video Generation",
    description: "Professional short & long videos with AI voice-over, subtitles, and advanced editing tools.",
    items: ["Unlimited video creation", "AI voice-over (multi-language)", "Auto subtitles & captions", "Graphics & transitions"]
  },
  {
    icon: Zap,
    title: "AI Automation",
    description: "One-click generation system for posts, images, text, and videos with multiple layout options.",
    items: ["Single prompt generation", "Multiple layout options", "Auto-optimization", "Bulk content creation"]
  },
  {
    icon: Calendar,
    title: "Social Media Management",
    description: "Complete scheduling and auto-posting solution for all major social media platforms.",
    items: ["Advanced scheduler", "Auto-posting to all platforms", "Bulk upload & posting", "Cross-platform sync"]
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Comprehensive dashboard with engagement tracking, insights, and downloadable reports.",
    items: ["Engagement tracking", "Platform-specific insights", "Conversion analytics", "PDF/Excel reports"]
  },
  {
    icon: Users,
    title: "Business Features",
    description: "Multi-user access, media library, template saving, and branded exports for teams.",
    items: ["Multi-user/team access", "Media storage library", "Template management", "Branded exports"]
  }
];

export const FeaturesGrid = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need for
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Social Success</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive platform combines AI-powered content creation with robust social media management 
            to help you dominate every platform.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-card"
            >
              <div className="mb-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
              
              <ul className="space-y-2">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};