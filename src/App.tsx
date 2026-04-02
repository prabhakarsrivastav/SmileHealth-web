import { Suspense, lazy } from "react";
import { Helmet } from "react-helmet";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoadingProvider, useLoading } from "./contexts/LoadingContext";
import GlobalLoadingScreen from "./components/GlobalLoadingScreen";
import ScrollToTop from "./components/ScrollToTop";
import EmergencyModal from "./components/EmergencyModal";
import Index from "./pages/Index";

// Lazy load all pages for code splitting (EXCEPT Home for LCP)
const NotFound = lazy(() => import("./pages/NotFound"));
const AboutClinic = lazy(() => import("./pages/AboutClinic"));
const DrAvneetPage = lazy(() => import("./pages/DrAvneetPage"));
const TechnologyPage = lazy(() => import("./pages/TechnologyPage"));
const NewPatientForm = lazy(() => import("./pages/NewPatientForm"));
const ClientTestimonialsPage = lazy(() => import("./pages/ClientTestimonialsPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const BlogPreviewPage = lazy(() => import("./pages/BlogPreviewPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const InsuranceFinancingPage = lazy(() => import("./pages/InsuranceFinancingPage"));
const CDCPPage = lazy(() => import("./pages/CDCPPage"));
const EmployeeTestimonialsPage = lazy(() => import("./pages/EmployeeTestimonialsPage"));
const DynamicServicePage = lazy(() => import("./pages/DynamicServicePage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));

// Service pages - lazy loaded
const EmergencyDentistryPage = lazy(() => import("./pages/services/EmergencyDentistryPage"));
const DentalExamsPage = lazy(() => import("./pages/services/DentalExamsPage"));
const FamilyDentistryPage = lazy(() => import("./pages/services/FamilyDentistryPage"));
const KidsDentistryPage = lazy(() => import("./pages/services/KidsDentistryPage"));
const ToothExtractionsPage = lazy(() => import("./pages/services/ToothExtractionsPage"));
const DentalFillingsPage = lazy(() => import("./pages/services/DentalFillingsPage"));
const DentalSealsPage = lazy(() => import("./pages/services/DentalSealsPage"));
const NitrousSedationPage = lazy(() => import("./pages/services/NitrousSedationPage"));
const NightGuardsPage = lazy(() => import("./pages/services/NightGuardsPage"));
const DentalBondingPage = lazy(() => import("./pages/services/DentalBondingPage"));
const DentalCrownsPage = lazy(() => import("./pages/services/DentalCrownsPage"));
const TeethWhiteningPage = lazy(() => import("./pages/services/TeethWhiteningPage"));
const DentalVeneersPage = lazy(() => import("./pages/services/DentalVeneersPage"));
const ClearAlignersPage = lazy(() => import("./pages/services/ClearAlignersPage"));
const DentalBridgesPage = lazy(() => import("./pages/services/DentalBridgesPage"));
const DentalImplantsPage = lazy(() => import("./pages/services/DentalImplantsPage"));
const PartialDenturesPage = lazy(() => import("./pages/services/PartialDenturesPage"));
const TMJConsultPage = lazy(() => import("./pages/services/TMJConsultPage"));
const RootCanalTherapyPage = lazy(() => import("./pages/services/RootCanalTherapyPage"));

const queryClient = new QueryClient();

// Loading fallback for lazy-loaded pages
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-muted-foreground text-sm">Loading...</p>
    </div>
  </div>
);

const AppContent = () => {
  const { isLoading } = useLoading();

  return (
    <>
      <Helmet>
        <title>Dental Health Services in Ottawa | Dental Clinic | Smile Health</title>
        <meta name="description" content="At Smile Health, your dental health in Ottawa comes first. From routine check-ups to advanced treatments, our trusted dental clinic delivers modern, comfortable care." />
        <meta property="og:title" content="Dental Health Services in Ottawa | Dental Clinic | Smile Health" />
        <meta property="og:description" content="At Smile Health, your dental health in Ottawa comes first. From routine check-ups to advanced treatments, our trusted dental clinic delivers modern, comfortable care." />
      </Helmet>
      <ScrollToTop />
      <GlobalLoadingScreen isLoading={isLoading} />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about-clinic" element={<AboutClinic />} />
          <Route path="/dr-avneet" element={<DrAvneetPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          {/* Service Pages */}
          <Route path="/services/emergency-dentistry" element={<EmergencyDentistryPage />} />
          <Route path="/services/dental-exams-cleanings" element={<DentalExamsPage />} />
          <Route path="/services/family-dentistry" element={<FamilyDentistryPage />} />
          <Route path="/services/kids-dentistry" element={<KidsDentistryPage />} />
          <Route path="/services/tooth-extractions" element={<ToothExtractionsPage />} />
          <Route path="/services/dental-fillings" element={<DentalFillingsPage />} />
          <Route path="/services/dental-sealants" element={<DentalSealsPage />} />
          <Route path="/services/nitrous-sedation" element={<NitrousSedationPage />} />
          <Route path="/services/night-guards" element={<NightGuardsPage />} />
          <Route path="/services/dental-bonding" element={<DentalBondingPage />} />
          <Route path="/services/dental-crowns" element={<DentalCrownsPage />} />
          <Route path="/services/dental-bridges" element={<DentalBridgesPage />} />
          <Route path="/services/dental-implants" element={<DentalImplantsPage />} />
          <Route path="/services/partial-dentures" element={<PartialDenturesPage />} />
          <Route path="/services/tmj-consult" element={<TMJConsultPage />} />
          <Route path="/services/root-canal-therapy" element={<RootCanalTherapyPage />} />
          <Route path="/services/teeth-whitening" element={<TeethWhiteningPage />} />
          <Route path="/services/dental-veneers" element={<DentalVeneersPage />} />
          <Route path="/services/clear-aligners" element={<ClearAlignersPage />} />
          <Route path="/new-patient-form" element={<NewPatientForm />} />
          <Route path="/client-testimonials" element={<ClientTestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/insurances-financing" element={<InsuranceFinancingPage />} />
          <Route path="/cdcp" element={<CDCPPage />} />
          <Route path="/employee-testimonials" element={<EmployeeTestimonialsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/blog/preview/:id" element={<BlogPreviewPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/services/:slug" element={<DynamicServicePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <EmergencyModal />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LoadingProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </LoadingProvider>
  </QueryClientProvider>
);

export default App;
