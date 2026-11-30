import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ReviewsSection } from "@/components/ReviewsSection";
import { OfferBand } from "@/components/OfferBand";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <HeroSection />
        <ProcessSection />
        <ServicesShowcase />
        <WorkShowcase />
        <ReviewsSection />
        <OfferBand />
      </main>
      <Footer />
    </div>
  );
}
