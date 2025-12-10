import { Button } from "@/components/ui/button";
import { Plane, Menu, X } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Plane className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
            <span className="text-2xl font-heading text-primary">Travel Tale's</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-primary transition-colors font-medium">Features</a>
            <a href="#ai" className="text-foreground hover:text-primary transition-colors font-medium">AI Tools</a>
            <a href="#destinations" className="text-foreground hover:text-primary transition-colors font-medium">Destinations</a>
            <a href="#dashboard" className="text-foreground hover:text-primary transition-colors font-medium">Dashboard</a>
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Button variant="default">Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-slide-in">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-foreground hover:text-primary transition-colors font-medium py-2">Features</a>
              <a href="#ai" className="text-foreground hover:text-primary transition-colors font-medium py-2">AI Tools</a>
              <a href="#destinations" className="text-foreground hover:text-primary transition-colors font-medium py-2">Destinations</a>
              <a href="#dashboard" className="text-foreground hover:text-primary transition-colors font-medium py-2">Dashboard</a>
              <Button variant="default" className="w-full">Get Started</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
