import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-dashboard.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-glow rounded-full blur-3xl opacity-20 animate-float" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }} />
      
      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-background/20">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">AI-Powered Content Creation</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Create Stunning
              <br />
              <span className="bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
                Social Content
              </span>
              <br />
              in Seconds
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl">
              Transform your social media with AI-powered design, video generation, automated posting, and comprehensive analytics. 
              All-in-one platform for content creators and businesses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="accent" size="lg" className="text-lg px-8 py-6 h-auto">
                Start Creating Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto bg-background/10 backdrop-blur-sm border-background/30 text-primary-foreground hover:bg-background/20">
                Watch Demo
              </Button>
            </div>
            
            <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-primary-foreground/60">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-foreground">50K+</div>
                <div className="text-sm">Content Pieces Created</div>
              </div>
              <div className="w-px h-12 bg-primary-foreground/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-foreground">10+</div>
                <div className="text-sm">Social Platforms</div>
              </div>
              <div className="w-px h-12 bg-primary-foreground/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-foreground">99%</div>
                <div className="text-sm">User Satisfaction</div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-glow">
              <img 
                src={heroImage} 
                alt="AI Social Media Dashboard" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-accent text-accent-foreground px-4 py-2 rounded-full shadow-card animate-float">
              <span className="text-sm font-semibold">✨ AI Powered</span>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-background text-foreground px-4 py-2 rounded-full shadow-card animate-float" style={{ animationDelay: '2s' }}>
              <span className="text-sm font-semibold">🚀 Automated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};