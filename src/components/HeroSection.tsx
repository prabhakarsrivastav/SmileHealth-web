import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { HeroImageCarousel } from "./HeroImageCarousel";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";

const TextCarousel = ({ items }: { items?: { text: string; subtext: string }[] }) => {
  const [index, setIndex] = useState(0);

  const defaultItems = [
    {
      text: "TOP-RATED DENTIST IN NEPEAN, GLOUCESTER & OTTAWA",
      subtext: "WITH 200+ GOOGLE REVIEWS"
    },
    {
      text: "YOUR SMILE, OUR PRIORITY",
      subtext: "Now Accepting New Patients, Emergency Visits, and a Range of Insurance Plans for Hassle-Free Care"
    },
    {
      text: "WELCOME TO SMILE HEALTH DENTAL",
      subtext: "Empowering Smiles with Compassionate Dental Care in Ottawa"
    }
  ];

  const displayItems = (items && items.length > 0) ? items : defaultItems;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % displayItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [displayItems.length]);

  return (
    <div className="absolute inset-0 z-20 flex items-start justify-center overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-b from-white/95 via-white/80 to-transparent"></div>
      {displayItems.map((item, i) => (
        <div
          key={i}
          className={`absolute inset-x-0 top-0 flex flex-col items-center justify-start text-center px-4 md:px-8 pt-2 md:pt-4 lg:pt-6 transition-all duration-500 ease-in-out ${i === index
            ? "opacity-100 transform translate-y-0"
            : "opacity-0 transform -translate-y-3"
            }`}
        >
          <h3 className="text-sm md:text-lg lg:text-xl xl:text-2xl font-bold text-[#2B686C] mb-0.5 md:mb-1 uppercase leading-tight tracking-wide" style={{ color: 'var(--primary-brand, #2B686C)' }}>
            {item.text}
          </h3>

          <p className="text-[11px] md:text-xs lg:text-sm text-[#F38821] font-semibold max-w-lg lg:max-w-xl" style={{ color: 'var(--secondary-brand, #F38821)' }}>
            {item.subtext}
          </p>
        </div>
      ))}
    </div>
  );
};

const HeroSection = ({ data }: { data?: any }) => {
  const navigate = useNavigationWithLoading();
  
  const title = data?.title || "Creating Beautiful Smiles That Last a Lifetime";
  const subtitle = data?.subtitle || "Trusted Family Dental Care";
  const description = data?.description || "Experience exceptional dental care in a warm, welcoming environment. Our expert team combines advanced technology with compassionate service to give you the smile you deserve.";
  const primaryButtonText = data?.primaryButtonText || "Request an Appointment";
  const secondaryButtonText = data?.secondaryButtonText || "613-225-0225";
  const heroImage = data?.heroImage;
  const carouselImages = data?.carouselImages || [];
  const textCarousel = data?.textCarousel || [];

  return (
    <section id="home" className="relative pt-32 pb-12 sm:pt-36 sm:pb-14 lg:pt-40 lg:pb-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.99) 0%, rgba(255, 255, 255, 0.98) 50%, rgba(240, 249, 255, 0.2) 100%)' }}>
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(135deg, rgba(39, 168, 224, 0.1) 0%, rgba(243, 136, 33, 0.1) 100%)' }}></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-[42%_58%] gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in relative z-10 pl-2 lg:pl-0 order-2 lg:order-1">
            <div className="flex flex-col space-y-4">
              <div className="inline-block">
                <span className="text-white font-bold text-xs sm:text-sm tracking-widest uppercase px-4 py-2 rounded-full shadow-md" style={{ backgroundColor: 'var(--secondary-brand, #F38821)' }}>
                  {subtitle}
                </span>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight tracking-tight">
              {title.includes("Beautiful Smiles") ? (
                <>
                  Creating <span className="font-bold" style={{ color: 'var(--secondary-brand, #F38821)' }}>Beautiful Smiles</span> That Last a Lifetime
                </>
              ) : title}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                variant="teal"
                className="text-white text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-5 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold rounded-xl"
                onClick={() => navigate('/#emergency-form')}
                style={{ backgroundColor: 'var(--primary-brand, #2B686C)' }}
              >
                <Calendar className="w-5 h-5 mr-2" />
                {primaryButtonText}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-5 font-semibold transition-all duration-300 hover:scale-105 rounded-xl"
                style={{ borderColor: 'var(--primary-brand, #2B686C)', color: 'var(--primary-brand, #2B686C)' }}
                asChild
              >
                <a href="tel:6132250225" onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--primary-brand, #2B686C)';
                  e.currentTarget.style.color = 'white';
                }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--primary-brand, #2B686C)';
                  }}>
                  <Phone className="w-5 h-5 mr-2" />
                  {secondaryButtonText}
                </a>
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6">
              <div className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold" style={{ color: 'var(--primary-brand, #2B686C)' }}>30+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center sm:text-left border-l border-r border-border px-2">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold" style={{ color: 'var(--primary-brand, #2B686C)' }}>15K+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Happy Patients</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold" style={{ color: 'var(--primary-brand, #2B686C)' }}>4.9</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-scale-in order-1 lg:order-2">
            <div className="rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 border-4 sm:border-8 border-background h-64 sm:h-80 md:h-96 lg:h-[500px] relative">
              {heroImage ? (
                <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
              ) : (
                <>
                  <TextCarousel items={textCarousel} />
                  <HeroImageCarousel images={carouselImages} />
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-black/5 mix-blend-overlay pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-20 h-20 sm:w-28 sm:h-28 rounded-full opacity-20 blur-3xl animate-pulse" style={{ backgroundColor: 'var(--primary-brand, #2B686C)' }}></div>
            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-24 h-24 sm:w-36 sm:h-36 rounded-full opacity-20 blur-3xl animate-pulse delay-700" style={{ backgroundColor: 'var(--secondary-brand, #F38821)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
