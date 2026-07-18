import { Footer } from "../../components/layout/footer";
import { FeaturesSection } from "../../components/sections/features-section";
import { HeroSection } from "../../components/sections/hero-section";
import { HowItWorksSection } from "../../components/sections/how-it-works-section";
import { StatsSection } from "../../components/sections/stats-section";
import { TestimonialsSection } from "../../components/sections/testimonials-section";
import { UpcomingEventsSection } from "../../components/sections/upcoming-events-section";

export default function LandingPage() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <UpcomingEventsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}


