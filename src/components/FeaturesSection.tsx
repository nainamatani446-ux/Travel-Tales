import { TravelIcon } from "@/components/TravelIcon";
import { 
  Sparkles, 
  Video, 
  Users, 
  User, 
  Gift, 
  MapPin 
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Budget Management",
    description: "Smart AI-powered budget tracking and expense predictions for your trips",
    color: "bg-primary",
  },
  {
    icon: Video,
    title: "Reels Section",
    description: "Watch and share travel reels for every destination you dream of visiting",
    color: "bg-accent",
  },
  {
    icon: Users,
    title: "Unknown Groups",
    description: "Connect with fellow travelers through end-to-end encrypted group chats",
    color: "bg-status-upcoming",
  },
  {
    icon: User,
    title: "Personal Profiles",
    description: "Create your profile and share your travel tales as beautiful highlights",
    color: "bg-primary",
  },
  {
    icon: Gift,
    title: "Reward System",
    description: "Earn cash vouchers and discounts on your next trip adventures",
    color: "bg-accent",
  },
  {
    icon: MapPin,
    title: "Location Explorer",
    description: "Discover amazing destinations with detailed guides and local insights",
    color: "bg-status-upcoming",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-card relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 right-10 opacity-30">
        <TravelIcon type="plane" className="w-32 h-32" />
      </div>
      <div className="absolute bottom-10 left-10 opacity-30">
        <TravelIcon type="camera" className="w-24 h-24" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-heading text-primary mb-4 underline-pink inline-block">
            Key Features
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6">
            Everything you need to plan, explore, and share your travel adventures
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-sage-light rounded-2xl p-8 hover-lift cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-card" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 font-body">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
