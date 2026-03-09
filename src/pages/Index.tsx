import AnnouncementBar from "@/components/AnnouncementBar";
// import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import InsuranceCarousel from "@/components/InsuranceCarousel";
import TeamSection from "@/components/TeamSection";
import TechnologySection from "@/components/TechnologySection";
import MeetDentistSection from "@/components/MeetDentistSection";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InsuranceSection from "@/components/InsuranceSection";
import EmergencySection from "@/components/EmergencySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { LocalBusinessSchema, WebSiteSchema, ServicesItemListSchema } from "@/components/SchemaMarkup";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* SEO Schema Markup */}
      <LocalBusinessSchema />
      <WebSiteSchema />
      <ServicesItemListSchema />

      <AnnouncementBar />
      <Navigation />
      <main>
        <HeroSection />
        <MeetDentistSection />
        <EmergencySection />
        <GoogleReviewsSection />
        {/* <TestimonialsSection /> */}
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <InsuranceCarousel />
        {/* <TeamSection /> */}
        {/* <TechnologySection /> */}
        <GallerySection />
        <InsuranceSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

