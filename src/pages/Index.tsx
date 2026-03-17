import { Suspense, lazy } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MeetDentistSection from "@/components/MeetDentistSection";
import { LocalBusinessSchema, WebSiteSchema, ServicesItemListSchema } from "@/components/SchemaMarkup";

// Lazy-loaded components below the fold
const EmergencySection = lazy(() => import("@/components/EmergencySection"));
const GoogleReviewsSection = lazy(() => import("@/components/GoogleReviewsSection"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const ServicesSection = lazy(() => import("@/components/ServicesSection"));
const WhyChooseSection = lazy(() => import("@/components/WhyChooseSection"));
const InsuranceCarousel = lazy(() => import("@/components/InsuranceCarousel"));
const GallerySection = lazy(() => import("@/components/GallerySection"));
const InsuranceSection = lazy(() => import("@/components/InsuranceSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const Footer = lazy(() => import("@/components/Footer"));

// Skeleton placeholders for lazy loaded sections
const SectionSkeleton = ({ height = "200px" }) => (
  <div className={`w-full bg-gray-50/50 animate-pulse`} style={{ height }}></div>
);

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
        
        {/* Lazy loaded sections inside custom Suspense wrappers to divide execution blocks for TBT */}
        <Suspense fallback={<SectionSkeleton height="600px" />}>
          <EmergencySection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="400px" />}>
          <GoogleReviewsSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="500px" />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="600px" />}>
          <ServicesSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="400px" />}>
          <WhyChooseSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="200px" />}>
          <InsuranceCarousel />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="500px" />}>
          <GallerySection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="320px" />}>
          <InsuranceSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="280px" />}>
          <CTASection />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-60 bg-gray-900 animate-pulse"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;

