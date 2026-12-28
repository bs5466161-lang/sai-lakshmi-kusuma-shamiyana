import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { FeaturedShowcase } from "@/components/FeaturedShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { GallerySection } from "@/components/GallerySection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FFFFFF] text-[#242424]">
        <Header />
        <main>
          <HeroSection />
          <IntroSection />
          <CollectionsSection />
          <FeaturedShowcase />
          <ServicesSection />
          <GallerySection />
          <WhyChooseUs />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
