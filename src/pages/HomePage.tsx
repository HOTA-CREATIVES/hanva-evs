import HeroSection from "../components/HeroSection";
import ServicesHighlightSection from "../components/ServicesHighlightSection";
import AboutComponent from "../components/AboutComponent";
import CatalogueSection from "../components/CatalogueSection";
import FeaturedPortfolioSection from "../components/FeaturedPortfolioSection";
import CatalogSwiperSection from "../components/CatalogSwiperCection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <ServicesHighlightSection />
      <AboutComponent />
      <CatalogueSection />
      <FeaturedPortfolioSection />
      <CatalogSwiperSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
