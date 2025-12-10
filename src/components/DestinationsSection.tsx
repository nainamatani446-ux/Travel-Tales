import { Button } from "@/components/ui/button";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

const destinations = [
  {
    name: "Imagica",
    dates: "January 1-3, 2025",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop",
    description: "Theme park adventure with thrilling rides and entertainment",
  },
  {
    name: "Varanasi",
    dates: "January 1-3, 2025",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400&h=300&fit=crop",
    description: "Spiritual journey along the sacred Ganges river",
  },
  {
    name: "Goa",
    dates: "Coming Soon",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop",
    description: "Beach paradise with vibrant nightlife and Portuguese heritage",
  },
  {
    name: "Mumbai",
    dates: "Coming Soon",
    image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400&h=300&fit=crop",
    description: "The city of dreams with Bollywood glamour and street food",
  },
];

export const DestinationsSection = () => {
  return (
    <section id="destinations" className="py-20 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-heading text-primary mb-4">
            Popular Destinations
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover amazing places curated just for you
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <div
              key={destination.name}
              className="group bg-sage-light rounded-3xl overflow-hidden hover-lift cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-heading text-card mb-1">
                    {destination.name}
                  </h3>
                  <div className="flex items-center gap-1 text-card/80 text-sm">
                    <Calendar className="w-4 h-4" />
                    {destination.dates}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-foreground text-sm mb-4">
                  {destination.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-primary text-sm font-medium">
                    <MapPin className="w-4 h-4" />
                    View Guide
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="default" size="lg">
            Explore All Destinations
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
