import { 
  Calculator, 
  Utensils, 
  Map, 
  Sun, 
  AlertTriangle,
  Sparkles,
  Hotel,
  Car,
  Activity,
  Wallet,
  Crown,
  Star,
  Route,
  Compass,
  CloudSun,
  Shirt,
  Calendar,
  Hospital
} from "lucide-react";

const aiCategories = [
  {
    title: "Cost Estimation",
    icon: Calculator,
    color: "bg-primary",
    items: [
      { icon: Utensils, text: "Dining" },
      { icon: Hotel, text: "Accommodation" },
      { icon: Car, text: "Transportation" },
      { icon: Activity, text: "Activities" },
      { icon: Wallet, text: "Budget friendly options" },
    ],
  },
  {
    title: "Culinary Guide",
    icon: Utensils,
    color: "bg-accent",
    items: [
      { icon: Crown, text: "Luxury recommendations based on preferences" },
      { icon: Star, text: "Seasonal or regional specialties" },
      { icon: Utensils, text: "Top rated restaurants and local vendors" },
    ],
  },
  {
    title: "Interactive Itinerary",
    icon: Map,
    color: "bg-status-upcoming",
    items: [
      { icon: Star, text: "Must visit places on user's interest" },
      { icon: Route, text: "AI-customized schedule suggestions" },
      { icon: Compass, text: "Offbeat places for unique experiences" },
      { icon: CloudSun, text: "Real-time traffic & weather updates" },
    ],
  },
  {
    title: "Seasonal Insights",
    icon: Sun,
    color: "bg-primary",
    items: [
      { icon: Shirt, text: "Weather-based packing lists" },
      { icon: Calendar, text: "Seasonal events & festivals alerts" },
    ],
  },
  {
    title: "Crisis Companion",
    icon: AlertTriangle,
    color: "bg-destructive",
    items: [
      { icon: Hospital, text: "Emergency assistance - hospitals, police" },
    ],
  },
];

export const AIFeaturesSection = () => {
  return (
    <section id="ai" className="py-20 grid-pattern relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-lg font-medium mb-6">
            <Sparkles className="w-5 h-5" />
            Powered by AI
          </div>
          <h2 className="text-4xl md:text-6xl font-heading text-primary">
            Smart Travel Assistant
          </h2>
          <p className="text-foreground text-lg max-w-2xl mx-auto mt-6">
            Let our AI handle the planning while you focus on making memories
          </p>
        </div>

        {/* AI Features Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-card rounded-3xl p-8 shadow-card hover-lift"
            >
              <div className={`${category.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                <category.icon className="w-7 h-7 text-card" />
              </div>
              <h3 className="text-2xl font-heading text-primary mb-6">
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-pink-light flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground text-sm leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
