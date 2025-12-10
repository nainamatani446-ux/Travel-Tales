import { Plane, Instagram, Twitter, Facebook, Youtube } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-card py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Plane className="w-8 h-8 text-primary" />
              <span className="text-3xl font-heading text-primary">Travel Tale's</span>
            </div>
            <p className="text-card/70 mb-6 max-w-md">
              Turning Miles Into Memories! Join thousands of travelers who plan, 
              explore, and share their adventures with our AI-powered platform.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Explore</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Destinations</a></li>
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Travel Guides</a></li>
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">AI Features</a></li>
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-card/70 hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card/20 mt-12 pt-8 text-center">
          <p className="text-card/60 text-sm">
            © 2025 Travel Tale's. All rights reserved. Made with ❤️ for travelers everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
};
