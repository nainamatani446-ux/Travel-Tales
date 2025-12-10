import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { AIFeaturesSection } from "@/components/AIFeaturesSection";
import { DashboardSection } from "@/components/DashboardSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AIFeaturesSection />
      <DestinationsSection />
      <DashboardSection />
      <Footer />
    </div>
  );
};

export default Index;
