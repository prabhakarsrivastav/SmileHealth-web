import { useState, useEffect } from "react";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { AlertCircle, Clock, Phone, CheckCircle, Heart, Zap, Shield, Ambulance, AlertTriangle, Wrench, Star, Award, Users, Eye, Activity, Target, TrendingUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ComponentRenderer } from "@/components/ComponentRenderer";
import { BACKEND_URL, standardizePhoneNumbers } from "@/lib/utils";
import { Helmet } from "react-helmet";
import { ServiceSchema } from "@/components/SchemaMarkup";
import dentalExamsHero from "@/assets/dental_exams_hero.webp";
import dentalFillingsHero from "@/assets/dental_fillings_hero.webp";
import examProcessCorrect from "@/assets/exam_process_correct.webp";
import dentalSealantsHero from "@/assets/dental_sealants_hero.webp";
import emergencyDentistryHero from "@/assets/emergency_dentistry_man_relieved.webp";
import dentalCrownsHero from "@/assets/dental_crowns_hero.webp";
import nitrousSedationHero from "@/assets/nitrous_sedation_hero.webp";
import kidsDentistryHero from "@/assets/kids_dentistry_hero.webp";
import toothExtractionsHero from "@/assets/tooth_extractions_hero.webp";
import rootCanalHero from "@/assets/root_canal_hero.webp";
import clearAlignersHeroClean from "@/assets/clear-aligners-hero-clean.webp";






// SEO data mapping for each service
// SEO data mapping for each service
const SERVICE_SEO: Record<string, { title: string; description: string; schema?: { name: string; url: string; serviceType: string } }> = {
  'dental-exams-cleanings': {
    title: 'Dental Exams & Cleanings in Ottawa | Preventive Care',
    description: 'Regular dental exams and cleanings in Ottawa help prevent cavities, detect issues early, and keep teeth and gums healthy for long-term oral wellness.',
    schema: {
      name: "General Dentistry in Ottawa",
      url: "https://www.smilehealth.ca/services/general-dentistry",
      serviceType: "General Dentistry"
    }
  },
  'dental-fillings': {
    title: 'Tooth-Colored Dental Fillings in Ottawa',
    description: 'We provide durable, tooth-colored dental fillings in Ottawa to restore damaged teeth, stop decay, and maintain a natural-looking smile.'
  },
  'dental-sealants': {
    title: 'Dental Sealants for Kids & Adults in Ottawa',
    description: 'Dental sealants in Ottawa provide an effective barrier against cavities, especially for children and teens, helping protect teeth from harmful bacteria.'
  },
  'emergency-dentistry': {
    title: 'Emergency Dentist in Ottawa | Same-Day Care',
    description: 'Get fast emergency dental care in Ottawa for tooth pain, broken teeth, or infections with same-day appointments and gentle treatment.',
    schema: {
      name: "Emergency Dentist in Ottawa",
      url: "https://www.smilehealth.ca/services/emergency-dentist",
      serviceType: "Emergency Dentistry"
    }
  },
  'family-dentistry': {
    title: 'Family Dentist in Ottawa | Complete Dental Care',
    description: 'We provide family dentistry in Ottawa with personalized care for children, adults, and seniors in a friendly, comfortable environment.',
    schema: {
      name: "Family Dentistry in Ottawa",
      url: "https://www.smilehealth.ca/services/family-dentistry",
      serviceType: "Family Dentistry"
    }
  },
  'kids-dentistry': {
    title: 'Kids Dentist in Ottawa | Gentle Pediatric Care',
    description: 'A child-friendly dental clinic in Ottawa helps kids feel comfortable while building healthy habits through gentle treatments and preventive dental care.',
    schema: {
      name: "Kids Dentistry in Ottawa",
      url: "https://www.smilehealth.ca/services/kids-dentistry",
      serviceType: "Pediatric Dentistry"
    }
  },
  'night-guards': {
    title: 'Custom Night Guards in Ottawa | Teeth Protection',
    description: 'Custom night guards in Ottawa help protect teeth from grinding, relieve jaw discomfort and reduce damage caused by nighttime clenching.'
  },
  'nitrous-sedation': {
    title: 'Nitrous Sedation Dentistry in Ottawa',
    description: 'Sedation dentistry in Ottawa helps anxious patients relax during dental procedures, ensuring comfortable, stress-free visits in a safe environment.'
  },
  'tooth-extractions': {
    title: 'Tooth Extractions in Ottawa | Safe & Gentle',
    description: 'We provide safe tooth extractions in Ottawa using gentle techniques to relieve pain, prevent infection, and support oral health recovery.'
  },
  'clear-aligners': {
    title: 'Clear Aligners in Ottawa | Invisalign Alternative',
    description: 'We provide clear aligners in Ottawa to straighten teeth discreetly with comfortable, removable trays designed for busy lifestyles.',
    schema: {
      name: "Invisalign in Ottawa",
      url: "https://www.smilehealth.ca/services/invisalign-clear-aligners",
      serviceType: "Invisalign Clear Aligners"
    }
  },
  'dental-bonding': {
    title: 'Dental Bonding in Ottawa | Fix Chips & Gaps',
    description: 'Dental bonding improves chipped, cracked or uneven teeth quickly, enhancing your smile with natural-looking cosmetic results.'
  },
  'dental-crowns': {
    title: 'Dental Crowns in Ottawa | Restore Your Smile',
    description: 'Dental crowns in Ottawa restore damaged teeth by improving strength, function and appearance while protecting long-term oral health.'
  },
  'dental-veneers': {
    title: 'Dental Veneers in Ottawa | Smile Makeover',
    description: 'Dental veneers in Ottawa enhance tooth color, shape and alignment, helping patients achieve brighter, more confident smiles naturally.',
    schema: {
      name: "Cosmetic Dentistry in Ottawa",
      url: "https://www.smilehealth.ca/services/cosmetic-dentistry",
      serviceType: "Cosmetic Dentistry"
    }
  },
  'teeth-whitening': {
    title: 'Professional Teeth Whitening in Ottawa',
    description: 'Professional teeth whitening in Ottawa removes stains safely and effectively, delivering brighter results that enhance your overall smile appearance.'
  },
  'dental-bridges': {
    title: 'Dental Bridges in Ottawa | Replace Missing Teeth',
    description: 'We provide dental bridges in Ottawa to replace missing teeth, restore chewing ability, and maintain proper bite alignment.'
  },
  'dental-implants': {
    title: 'Dental Implants in Ottawa | Permanent Tooth Loss',
    description: 'We provide dental implants in Ottawa as a long-term solution to replace missing teeth with natural look, strength, and function.',
    schema: {
      name: "Dental Implants in Ottawa",
      url: "https://www.smilehealth.ca/services/dental-implants",
      serviceType: "Dental Implants"
    }
  },
  'partial-dentures': {
    title: 'Partial Dentures in Ottawa | Comfortable Fit',
    description: 'We provide partial dentures in Ottawa to replace missing teeth comfortably while improving speech, appearance, and daily function.'
  },
  'root-canal-therapy': {
    title: 'Root Canal Therapy in Ottawa | Pain Relief',
    description: 'Root canal therapy in Ottawa removes infection, relieves severe tooth pain, and preserves your natural tooth for long-term oral health.'
  },
  'tmj-consult': {
    title: 'TMJ Consultation in Ottawa | Jaw Pain Relief',
    description: 'TMJ consultations in Ottawa help diagnose jaw pain, headaches, and bite issues, guiding personalized treatment for long-term comfort.'
  }
};

// Local image overrides for scary or incorrect production images
const SERVICE_OVERRIDES: Record<string, any> = {
  'dental-exams-cleanings': {
    hero: {
      heroImage: dentalExamsHero
    },
    process: {
      image: examProcessCorrect
    }
  },
  'dental-fillings': {
    hero: {
      heroImage: dentalFillingsHero
    }
  },
  'dental-sealants': {
    hero: {
      heroImage: dentalSealantsHero
    }
  },
  'emergency-dentistry': {
    hero: {
      heroImage: emergencyDentistryHero
    }
  },
  'dental-crowns': {
    hero: {
      heroImage: dentalCrownsHero
    }
  },
  'nitrous-sedation': {
    hero: {
      heroImage: nitrousSedationHero
    }
  },
  'kids-dentistry': {
    hero: {
      heroImage: kidsDentistryHero
    }
  },
  'tooth-extractions': {
    hero: {
      heroImage: toothExtractionsHero
    }
  },
  'root-canal-therapy': {
    hero: {
      heroImage: rootCanalHero
    }
  },
  'clear-aligners': {
    hero: {
      title: 'Straumann Clear Correct',
      heroImage: clearAlignersHeroClean
    }
  }
};





// Icon mapping for dynamic icon rendering
const iconMap: Record<string, any> = {
  Shield, Heart, Zap, AlertCircle, AlertTriangle, Wrench, Star, Award, Users, Clock, Phone, Eye, Activity, Target, TrendingUp, Check, CheckCircle, Ambulance
};

// Soothing color palette - forces all colors to be from this palette (more orange emphasis)
const SOOTHING_COLORS = {
  primary: '#2B686C',      // Soothing dark teal
  secondary: '#F38821',    // Main soothing orange
  lightTeal: '#96BBBE',    // Light teal
  lightOrange: '#D4A68A',  // Light orange
  warmOrange: '#C98860',   // Warm/darker orange
  softOrange: '#E0B89A',   // Soft/lighter orange
};

// Force any color to soothing palette - prioritizes orange with 3:1 ratio
const getSoothingColor = (index: number): string => {
  // Pattern: Orange, Teal, Warm Orange, Light Orange (3 oranges, 1 teal)
  const colorPattern = [
    SOOTHING_COLORS.secondary,   // Orange
    SOOTHING_COLORS.primary,     // Teal
    SOOTHING_COLORS.warmOrange,  // Warm Orange
    SOOTHING_COLORS.lightOrange, // Light Orange
  ];
  return colorPattern[index % colorPattern.length];
};

// Custom Dental Chair Icon from reference
const DentalChairIcon = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Chair Body */}
    <path d="M20 35 C 15 35, 10 40, 10 45 L 25 60 L 45 45 L 75 75 L 85 65 L 55 35 L 35 50 L 20 35 Z" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M20 35 L 35 50" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M45 45 L 55 35" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    {/* Stand */}
    <path d="M40 52 L 40 85" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" />

    {/* Base */}
    <ellipse cx="40" cy="85" rx="15" ry="5" stroke="#7FB5B5" strokeWidth="3" />

    {/* Sparkles */}
    <path d="M80 15 L 83 20 L 88 23 L 83 26 L 80 31 L 77 26 L 72 23 L 77 20 Z" stroke="#2B686C" strokeWidth="2" fill="none" />
    <path d="M92 25 L 94 28 L 97 30 L 94 32 L 92 35 L 90 32 L 87 30 L 90 28 Z" stroke="#2B686C" strokeWidth="2" fill="none" />
  </svg>
);

// Custom Dental Tools Icon (Mirror, Explorer, Drill)
const DentalToolsIcon = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Dental Mirror (Left) */}
    <g transform="translate(15, 10)">
      {/* Handle */}
      <path d="M15 85 L 15 45" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 85 L 20 85" stroke="#2B686C" strokeWidth="3" strokeLinecap="round" />
      {/* Stem */}
      <path d="M15 45 L 15 25" stroke="#7FB5B5" strokeWidth="2" />
      {/* Mirror Head (Circle) */}
      <circle cx="15" cy="15" r="10" stroke="#2B686C" strokeWidth="3" />
      <circle cx="15" cy="15" r="7" stroke="#7FB5B5" strokeWidth="1" opacity="0.5" />
      {/* Reflection shine */}
      <path d="M12 12 L 18 18" stroke="#7FB5B5" strokeWidth="2" opacity="0.6" />
    </g>

    {/* Explorer / Probe (Middle) */}
    <g transform="translate(45, 10)">
      {/* Handle */}
      <path d="M10 85 L 10 40" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" />
      <rect x="5" y="75" width="10" height="2" fill="#2B686C" />
      <rect x="5" y="82" width="10" height="2" fill="#2B686C" />
      {/* Hook Stem */}
      <path d="M10 40 L 10 25 L 20 15" stroke="#7FB5B5" strokeWidth="2" strokeLinejoin="round" />
      {/* Sharp Tip */}
      <path d="M20 15 L 5 15" stroke="#2B686C" strokeWidth="2" strokeLinecap="round" />
    </g>

    {/* Drill / Handpiece (Right) */}
    <g transform="translate(75, 10)">
      {/* Handle Body (Thicker) */}
      <path d="M10 85 L 15 40" stroke="#7FB5B5" strokeWidth="4" strokeLinecap="round" />
      <path d="M5 85 L 20 85" stroke="#2B686C" strokeWidth="3" strokeLinecap="round" />
      {/* Angled Neck */}
      <path d="M15 40 L 25 25" stroke="#7FB5B5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Head */}
      <rect x="22" y="18" width="8" height="10" rx="2" stroke="#2B686C" strokeWidth="2" fill="none" />
      {/* Bur/Drill Bit */}
      <path d="M30 23 L 40 23" stroke="#2B686C" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

interface StaticServiceRendererProps {
  serviceKey: string;
}

const renderHeroSection = (serviceData: any, serviceKey?: string, navigate?: any) => {
  if (!serviceData.hero?.enabled) return null;

  return (
    <section
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{
        background: `linear-gradient(to bottom right, #f8f9fa, #ffffff)`
      }}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6 animate-fade-in">

            {/* Conditional rendering for Service Icons */}
            {serviceKey === 'family-dentistry' ? (
              <div className="mb-6">
                <img src="/images/family-dentistry-icon-v2.png" alt="Family Dentistry" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'teeth-whitening' ? (
              <div className="mb-6">
                <img src="/images/teeth-whitening-icon-v2.png" alt="Teeth Whitening" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-implants' ? (
              <div className="mb-6">
                <img src="/images/dental-implant-icon-v2.png" alt="Dental Implant" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-bridges' ? (
              <div className="mb-6">
                <img src="/images/dental-bridge-icon-v2.png" alt="Dental Bridge" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-crowns' ? (
              <div className="mb-6">
                <img
                  src="/images/dental-crowns-icon-v2.png"
                  alt="Dental Crown"
                  width="96"
                  height="96"
                  className="w-24 h-24 object-contain"
                  loading="lazy"
                  decoding="async"
                  style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.2)) drop-shadow(0px 0px 2px rgba(43,104,108,0.3))' }}
                />
              </div>
            ) : serviceKey === 'emergency-dentistry' ? (
              <div className="mb-6">
                <img src="/images/emergency-dentistry-icon-v3.png" alt="Emergency Dentistry" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-exams-cleanings' ? (
              <div className="mb-6">
                <img src="/images/dental-exams-cleanings-icon-v2.png" alt="Dental Exams & Cleanings" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-fillings' ? (
              <div className="mb-6">
                <img src="/images/dental-fillings-icon-v2.png" alt="Dental Fillings" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-sealants' ? (
              <div className="mb-6">
                <img src="/images/dental-sealants-icon-v2.png" alt="Dental Sealants" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'kids-dentistry' ? (
              <div className="mb-6">
                <img src="/images/kids-dentistry-icon-v2.png" alt="Kids Dentistry" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'night-guards' ? (
              <div className="mb-6">
                <img src="/images/night-guards-icon-v2.png" alt="Night Guards" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'tooth-extractions' ? (
              <div className="mb-6">
                <img src="/images/tooth-extractions-icon-v2.png" alt="Tooth Extractions" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'invisalign-clear-aligners' || serviceKey === 'clear-aligners' ? (
              <div className="mb-6">
                <img
                  src="/images/straumann-clear-icon.png"
                  alt="Clear Aligners"
                  width="96"
                  height="96"
                  className="w-24 h-24 object-contain"
                  loading="lazy"
                  decoding="async"
                  style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.2)) drop-shadow(0px 0px 2px rgba(43,104,108,0.3))' }}
                />
              </div>
            ) : serviceKey === 'dental-bonding' ? (
              <div className="mb-6">
                <img src="/images/dental-bonding-icon-v2.png" alt="Dental Bonding" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'dental-veneers' ? (
              <div className="mb-6">
                <img src="/images/dental-veneers-icon-v2.png" alt="Dental Veneers" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'partial-dentures' ? (
              <div className="mb-6">
                <img src="/images/partial-dentures-icon-v2.png" alt="Partial Dentures" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'root-canal-therapy' ? (
              <div className="mb-6">
                <img src="/images/root-canal-icon-v2.png" alt="Root Canal Therapy" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'tmj-consult' ? (
              <div className="mb-6">
                <img src="/images/tmj-consult-icon.png" alt="TMJ Consult" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : serviceKey === 'nitrous-sedation' ? (
              <div className="mb-6">
                <img src="/images/nitrous-sedation-icon-v2.png" alt="Nitrous Sedation" width="80" height="80" className="w-20 h-20 object-contain" loading="lazy" decoding="async" />
              </div>
            ) : (
              <p className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-white/80 backdrop-blur-sm shadow-sm" style={{ color: SOOTHING_COLORS.primary }}>{serviceData.hero.category}</p>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
              {serviceData.hero.title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
              {serviceData.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="teal"
                className="px-8 py-4 rounded-xl font-semibold text-white shadow-lg"
                style={{ backgroundColor: '#2B686C' }}
                onClick={() => navigate('/#emergency-form')}
              >
                {serviceData.hero.primaryButtonText}
              </Button>
              {serviceData.hero.secondaryButtonText && (
                <Button
                  className="px-8 py-4 rounded-xl font-semibold border-2"
                  style={{ borderColor: '#2B686C', color: '#2B686C' }}
                  variant="outline"
                >
                  {serviceData.hero.secondaryButtonText}
                </Button>
              )}
            </div>
          </div>
          {serviceData.hero.heroImage && (
            <div className="rounded-3xl overflow-hidden shadow-2xl max-w-xl mx-auto lg:mx-0 w-full">
              <img
                src={serviceData.hero.heroImage}
                alt={serviceData.hero.heroImageAlt}
                className="w-full h-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};


const renderBenefitsSection = (serviceData: any) => {
  if (!serviceData.benefits?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.benefits.backgroundColor }}>
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center">{serviceData.benefits.title}</h2>
        <p className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          {serviceData.benefits.subtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {serviceData.benefits.items?.map((item: any, index: number) => {
            const Icon = iconMap[item.icon] || Shield;
            const itemColor = getSoothingColor(index);
            return (
              <div key={item._id || index} className="group bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${itemColor}15` }}>
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: itemColor }} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const renderFeaturesSection = (serviceData: any) => {
  if (!serviceData.features?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.features.backgroundColor }}>
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center">{serviceData.features.title}</h2>
        <p className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          {serviceData.features.subtitle}
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {serviceData.features.imagePosition === 'left' && serviceData.features.image && (
            <div className="rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
              <img 
                src={serviceData.features.image} 
                alt={serviceData.features.imageAlt || "Features"} 
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="space-y-6 order-1 lg:order-2">
            {serviceData.features.items?.map((item: any, index: number) => {
              const Icon = iconMap[item.icon] || CheckCircle;
              const itemColor = getSoothingColor(index);
              return (
                <div key={item._id || index} className="flex gap-4 sm:gap-6 bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: itemColor }}>
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {serviceData.features.imagePosition === 'right' && serviceData.features.image && (
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={serviceData.features.image} 
                alt={serviceData.features.imageAlt || "Features"} 
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


const renderWhatToExpectSection = (serviceData: any) => {
  if (!serviceData.whatToExpect?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.whatToExpect.backgroundColor }}>
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center">{serviceData.whatToExpect.title}</h2>
        {serviceData.whatToExpect.subtitle && (
          <p className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">{serviceData.whatToExpect.subtitle}</p>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {serviceData.whatToExpect.image && (
            <div className="rounded-3xl overflow-hidden shadow-2xl sticky top-24">
              <img 
                src={serviceData.whatToExpect.image} 
                alt={serviceData.whatToExpect.imageAlt || "What to Expect"} 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="space-y-4 sm:space-y-6">
            {serviceData.whatToExpect.items?.map((item: any, index: number) => {
              const itemColor = getSoothingColor(index);
              return (
                <div key={index} className="bg-white rounded-2xl shadow-md p-4 sm:p-6 border-l-4" style={{ borderColor: itemColor }}>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: itemColor }}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <ul className="space-y-2.5">
                        {item.items?.map((listItem: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2 sm:gap-3">
                            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" style={{ color: itemColor }} />
                            <span className="text-sm sm:text-base text-gray-600 leading-relaxed">{listItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const renderTipsSection = (serviceData: any) => {
  if (!serviceData.tips?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.tips.backgroundColor }}>
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center">{serviceData.tips.title}</h2>
        {serviceData.tips.subtitle && (
          <p className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">{serviceData.tips.subtitle}</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceData.tips.sections?.map((section: any, index: number) => {
            const sectionColor = getSoothingColor(index);
            return (
              <div key={index} className="bg-white rounded-2xl shadow-md p-6 border-t-4" style={{ borderColor: sectionColor }}>
                <div className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center text-white font-bold" style={{ backgroundColor: sectionColor }}>
                  {index + 1}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items?.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: sectionColor }} />
                      <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const renderFAQSection = (serviceData: any) => {
  if (!serviceData.faq?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.faq.backgroundColor }}>
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center">{serviceData.faq.title}</h2>
        {serviceData.faq.subtitle && (
          <p className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">{serviceData.faq.subtitle}</p>
        )}
        <div className="space-y-4 sm:space-y-6">
          {serviceData.faq.faqs?.map((faq: any, index: number) => (
            <div key={faq._id || index} className="bg-white rounded-2xl shadow-md p-6 sm:p-8 border-l-4" style={{ borderColor: '#2B686C' }}>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white" style={{ backgroundColor: '#2B686C' }}>
                  Q
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const renderCTASection = (serviceData: any, navigate?: any) => {
  if (!serviceData.cta?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #2B686C, #1a4d50)' }}>
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
      <div className="container mx-auto text-center relative z-10 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">{serviceData.cta.title}</h2>
        <p className="text-base sm:text-lg lg:text-xl text-white/80 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
          {serviceData.cta.description}
        </p>
        {serviceData.cta.showContactInfo && (
          <div className="text-white mb-8 space-y-2">
            <p className="text-base sm:text-lg flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> 
              <a href="tel:6132250225" className="hover:underline">613-225-0225</a>
            </p>
            <p className="text-base sm:text-lg flex items-center justify-center gap-2"><Target className="w-5 h-5" /> {serviceData.cta.address}</p>
          </div>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="teal"
            className="px-8 sm:px-10 py-4 rounded-xl font-semibold text-base sm:text-lg shadow-xl text-white"
            style={{ backgroundColor: '#F38821' }}
            onClick={() => navigate('/#emergency-form')}
          >
            {serviceData.cta.primaryButtonText}
          </Button>
          {serviceData.cta.secondaryButtonText && (
            <Button
              className="px-8 sm:px-10 py-4 rounded-xl font-semibold text-base sm:text-lg border-2 bg-white"
              style={{ borderColor: '#F38821', color: '#F38821' }}
            >
              {serviceData.cta.secondaryButtonText}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

const renderProcessSection = (serviceData: any) => {
  if (!serviceData.process?.enabled) return null;

  const hasProcessImage = !!serviceData.process.image;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.process.backgroundColor }}>
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center">{serviceData.process.title}</h2>
        {serviceData.process.subtitle && (
          <p className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12 sm:mb-16">{serviceData.process.subtitle}</p>
        )}

        {hasProcessImage ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="space-y-4 sm:space-y-6">
              {serviceData.process.steps?.map((step: any, index: number) => {
                const stepColor = getSoothingColor(index);
                return (
                  <div key={step._id || index} className="flex gap-4 sm:gap-6 items-start bg-white rounded-2xl p-4 sm:p-6 shadow-md">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: stepColor }}>
                        {step.stepNumber || index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                      {step.image && (
                        <div className="mt-3">
                          <img 
                            src={step.image} 
                            alt={step.imageAlt || step.title} 
                            className="w-full rounded-xl shadow-sm object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl sticky top-24">
              <img 
                src={serviceData.process.image} 
                alt={serviceData.process.imageAlt || serviceData.process.title} 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
            {serviceData.process.steps?.map((step: any, index: number) => {
              const stepColor = getSoothingColor(index);
              return (
                <div key={step._id || index} className="flex gap-4 sm:gap-6 bg-white rounded-2xl p-6 sm:p-8 shadow-md">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: stepColor }}>
                      {step.stepNumber || index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.description}</p>
                    {step.image && (
                      <div className="mt-4">
                        <img 
                          src={step.image} 
                          alt={step.imageAlt || step.title} 
                          className="w-full rounded-xl shadow-sm object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

const renderIntroductionSection = (serviceData: any) => {
  if (!serviceData.introduction?.enabled) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: serviceData.introduction.backgroundColor }}>
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">{serviceData.introduction.title}</h2>
            {serviceData.introduction.subtitle && (
              <p className="text-lg sm:text-xl text-gray-700 font-medium">{serviceData.introduction.subtitle}</p>
            )}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">{serviceData.introduction.description}</p>
          </div>
          {serviceData.introduction.image && (
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={serviceData.introduction.image} 
                alt={serviceData.introduction.imageAlt || "Introduction"} 
                width="800"
                height="600"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Section renderer map
const sectionRenderers: Record<string, (serviceData: any, serviceKey?: string, navigate?: any) => JSX.Element | null> = {
  hero: renderHeroSection,
  introduction: renderIntroductionSection,
  benefits: renderBenefitsSection,
  features: renderFeaturesSection,
  process: renderProcessSection,
  whatToExpect: renderWhatToExpectSection,
  tips: renderTipsSection,
  faq: renderFAQSection,
  cta: renderCTASection,
};

// Main component
export function StaticServiceRenderer({ serviceKey }: StaticServiceRendererProps) {
  const navigate = useNavigationWithLoading();
  const [serviceData, setServiceData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BACKEND_URL}/api/static-services/${serviceKey}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          let updatedData = standardizePhoneNumbers(data.data);
          
          // Apply local overrides if they exist for this service
          const overrides = SERVICE_OVERRIDES[serviceKey];
          if (overrides) {
            if (overrides.hero && updatedData.hero) {
              updatedData.hero = { ...updatedData.hero, ...overrides.hero };
            }
            if (overrides.process && updatedData.process) {
              updatedData.process = { ...updatedData.process, ...overrides.process };
            }
          }
          
          setServiceData(updatedData);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [serviceKey]);


  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!serviceData) return <div className="min-h-screen flex items-center justify-center">Service not found</div>;

  // Build component map for quick lookup
  const customComponents = serviceData.customComponents || [];
  const componentMap = new Map<string, any>(
    customComponents.map((c: any) => [c.id, c])
  );

  // Check if we have unified order (sections + components interleaved)
  const hasUnifiedOrder = serviceData.unifiedOrder?.length > 0;

  // Default section order
  const defaultSectionOrder = ['hero', 'introduction', 'benefits', 'features', 'process', 'whatToExpect', 'tips', 'faq', 'cta'];

  // Render function for a single item (section or component)
  const renderItem = (itemId: string, index: number) => {
    // Check if it's a section
    const renderer = sectionRenderers[itemId];
    if (renderer) {
      return <div key={`${itemId}-${index}`}>{renderer(serviceData, serviceKey, navigate)}</div>;
    }

    // Check if it's a component
    const component = componentMap.get(itemId);
    if (component) {
      // Skip disabled components
      if (component.enabled === false) {
        return null;
      }
      return (
        <div key={component.id || `custom-${index}`}>
          <ComponentRenderer component={component} />
        </div>
      );
    }

    return null;
  };

  // Get SEO data for the current service
  const seoData = SERVICE_SEO[serviceKey];

  return (
    <div className="min-h-screen bg-white">
      {seoData && (
        <>
          <Helmet>
            <title>{seoData.title}</title>
            <meta name="description" content={seoData.description} />
          </Helmet>
          <ServiceSchema
            serviceName={seoData.schema?.name || seoData.title.split('|')[0].trim()}
            serviceDescription={seoData.description}
            serviceUrl={seoData.schema?.url || `https://www.smilehealth.ca/services/${serviceKey}`}
            serviceType={seoData.schema?.serviceType || "Dental Service"}
          />
        </>
      )}
      <Navigation />

      {hasUnifiedOrder ? (
        // Render using unified order (sections and components interleaved)
        serviceData.unifiedOrder.map((itemId: string, index: number) => renderItem(itemId, index))
      ) : (
        // Fallback: render sections first, then components
        <>
          {(serviceData.sectionOrder?.length > 0 ? serviceData.sectionOrder : defaultSectionOrder)
            .map((sectionName: string, index: number) => {
              const renderer = sectionRenderers[sectionName];
              if (renderer) {
                return <div key={`${sectionName}-${index}`}>{renderer(serviceData, serviceKey, navigate)}</div>;
              }
              return null;
            })}

          {(serviceData.customComponents || [])
            .filter((component: any) => component.enabled !== false)
            .map((component: any, index: number) => (
              <div key={component.id || `custom-${index}`}>
                <ComponentRenderer component={component} />
              </div>
            ))}
        </>
      )}

      <Footer />
    </div>
  );
}

export default StaticServiceRenderer;
