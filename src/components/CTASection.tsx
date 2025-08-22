import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-glow rounded-full blur-3xl opacity-20 animate-float" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }} />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-background/20">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">Ready to Transform Your Content?</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
            Start Creating Professional
            <br />
            <span className="bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
              Social Content Today
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of creators and businesses who are already using our AI-powered platform 
            to create stunning content that drives engagement and grows their audience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="accent" size="lg" className="text-lg px-8 py-6 h-auto">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto bg-background/10 backdrop-blur-sm border-background/30 text-primary-foreground hover:bg-background/20">
              Schedule Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-background/20">
              <div className="text-2xl font-bold text-primary-foreground mb-2">Free Trial</div>
              <div className="text-primary-foreground/80">No credit card required</div>
            </div>
            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-background/20">
              <div className="text-2xl font-bold text-primary-foreground mb-2">24/7 Support</div>
              <div className="text-primary-foreground/80">Expert help when you need it</div>
            </div>
            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-background/20">
              <div className="text-2xl font-bold text-primary-foreground mb-2">Cancel Anytime</div>
              <div className="text-primary-foreground/80">No long-term commitments</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};