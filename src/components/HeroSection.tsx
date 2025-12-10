import { Button } from "@/components/ui/button";
import { TravelIcon } from "@/components/TravelIcon";
import { ArrowRight, Sparkles } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen grid-pattern overflow-hidden pt-16">
      {/* Floating Icons */}
      <div className="absolute top-24 left-10 animate-float opacity-80">
        <TravelIcon type="luggage" className="w-24 h-24" />
      </div>
      <div className="absolute top-32 right-10 animate-float-delayed opacity-80">
        <TravelIcon type="palm" className="w-28 h-28" />
      </div>
      <div className="absolute bottom-32 left-20 animate-float-delayed opacity-80">
        <TravelIcon type="compass" className="w-20 h-20" />
      </div>
      <div className="absolute bottom-20 right-20 animate-float opacity-80">
        <TravelIcon type="car" className="w-28 h-28" />
      </div>
      <div className="absolute top-1/2 left-5 animate-float opacity-60 hidden lg:block">
        <TravelIcon type="globe" className="w-16 h-16" />
      </div>

      {/* Main Content Card */}
      <div className="container mx-auto px-4 flex items-center justify-center min-h-screen">
        <div className="relative bg-card rounded-3xl shadow-card p-8 md:p-16 max-w-4xl mx-auto transform -rotate-1 hover:rotate-0 transition-transform duration-500">
          {/* Decorative torn paper effect */}
          <div className="absolute -top-3 left-1/4 right-1/4 h-6 bg-card rounded-t-full" />
          
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-pink-light text-primary px-4 py-2 rounded-full text-sm font-medium animate-slide-up">
              <Sparkles className="w-4 h-4" />
              AI-Powered Travel Planning
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading text-primary animate-slide-up animation-delay-200">
              Travel Tale's
            </h1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-foreground font-medium animate-slide-up animation-delay-400">
              - Turning Miles Into Memories!
            </p>

            {/* Description */}
            <p className="text-muted-foreground max-w-xl mx-auto text-lg animate-slide-up animation-delay-600">
              Plan your perfect journey with AI-powered budgeting, discover hidden gems, 
              connect with fellow travelers, and share your adventures with the world.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-slide-up animation-delay-600">
              <Button variant="hero" size="xl">
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl">
                Explore Features
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border mt-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Travelers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading text-accent">200+</div>
                <div className="text-sm text-muted-foreground">Destinations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading text-primary">4.9</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            fill="hsl(var(--card))"
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,90 1440,60 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </section>
  );
};
