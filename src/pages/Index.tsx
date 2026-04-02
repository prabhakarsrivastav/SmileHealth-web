import { Suspense, lazy } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MeetDentistSection from "@/components/MeetDentistSection";
import { LocalBusinessSchema, WebSiteSchema, ServicesItemListSchema } from "@/components/SchemaMarkup";
import { useState, useEffect } from "react";
import { BACKEND_URL } from "@/lib/utils";
import { toast } from "sonner";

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
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for preview parameter
    const params = new URLSearchParams(window.location.search);
    const previewId = params.get('preview');
    
    // Determine endpoint
    const endpoint = previewId 
      ? `${BACKEND_URL}/api/landing-page/version/${previewId}` 
      : `${BACKEND_URL}/api/landing-page`;

    fetch(endpoint)
      .then(res => res.json())
      .then(res => {
        // Safe data extraction
        const data = res.data;
        
        if (res.success && data) {
          setConfig(data);
          
          if (previewId) {
            toast.success(`Preview Mode: ${data.name}`, {
              description: "You are viewing a draft version. This is not live yet.",
              duration: 5000,
            });
          }

          // Apply dynamic theme colors
          const root = document.documentElement;
          if (data.theme?.primaryColor) {
            root.style.setProperty('--primary-brand', data.theme.primaryColor);
          }
          if (data.theme?.secondaryColor) {
            root.style.setProperty('--secondary-brand', data.theme.secondaryColor);
          }
        } else {
          // If preview failed, try loading active config
          if (previewId) {
            toast.error("Preview failed to load. Showing live site.");
            fetch(`${BACKEND_URL}/api/landing-page`)
              .then(r => r.json())
              .then(r => {
                if (r.success) setConfig(r.data);
              });
          }
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch landing page config:", err);
        if (previewId) {
          toast.error("Preview failed to connect.");
        }
        setLoading(false);
      });
  }, []);
  return (
    <div className="min-h-screen">
      {/* SEO Schema Markup */}
      <LocalBusinessSchema />
      <WebSiteSchema />
      <ServicesItemListSchema />

      <AnnouncementBar data={config?.announcement} />
      <Navigation />
      
      <main>
        <HeroSection data={config?.hero} />
        <MeetDentistSection data={config?.meetDentist} />
        
        {/* Lazy loaded sections inside custom Suspense wrappers to divide execution blocks for TBT */}
        <Suspense fallback={<SectionSkeleton height="600px" />}>
          <EmergencySection data={config?.emergency} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="400px" />}>
          <GoogleReviewsSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="500px" />}>
          <AboutSection data={config?.aboutPractice} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="600px" />}>
          <ServicesSection data={config?.servicesHeader} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="400px" />}>
          <WhyChooseSection data={config?.whyChoose} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="200px" />}>
          <InsuranceCarousel data={config?.insurance} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="500px" />}>
          <GallerySection data={config?.gallery} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="320px" />}>
          <InsuranceSection data={config?.insuranceInfo} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton height="280px" />}>
          <CTASection data={config?.cta} />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-60 bg-gray-900 animate-pulse"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;

