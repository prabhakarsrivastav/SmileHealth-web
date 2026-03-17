import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

// Import images
import heroTeam from "@/assets/hero-team.webp";
import heroImage from "@/assets/hero-image.webp";
import clinicReception from "@/assets/clinic-reception.webp";
import perfectSmile from "@/assets/perfect-smile.webp";
import aboutClinic from "@/assets/about-clinic.webp";

// Synchronized slides - each text has a corresponding image
const slides = [
    {
        text: "TOP-RATED DENTIST IN NEPEAN, GLOUCESTER & OTTAWA",
        subtext: "WITH 200+ GOOGLE REVIEWS",
        image: perfectSmile,
        imageAlt: "Happy patient with perfect smile"
    },
    {
        text: "YOUR SMILE, OUR PRIORITY",
        subtext: "Now Accepting New Patients, Emergency Visits, and a Range of Insurance Plans for Hassle-Free Care",
        image: heroImage,
        imageAlt: "Compassionate dental care"
    },
    {
        text: "WELCOME TO SMILE HEALTH DENTAL",
        subtext: "Empowering Smiles with Compassionate Dental Care in Ottawa",
        image: heroTeam,
        imageAlt: "Our dedicated dental team"
    }
];

interface HeroBannerProps {
    customSlides?: typeof slides;
}

export const HeroBanner = ({ customSlides = slides }: HeroBannerProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 50 });

    // Sync the index when embla scrolls
    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setCurrentIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    // Auto-advance every 5 seconds
    useEffect(() => {
        if (!emblaApi) return;

        emblaApi.on('select', onSelect);
        onSelect();

        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 5000);

        return () => {
            clearInterval(interval);
            emblaApi.off('select', onSelect);
        };
    }, [emblaApi, onSelect]);

    const activeSlide = customSlides[currentIndex] || customSlides[0];

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden">
            {/* Image Carousel */}
            <div className="absolute inset-0 w-full h-full" ref={emblaRef}>
                <div className="flex w-full h-full">
                    {customSlides.map((slide, index) => (
                        <div className="flex-[0_0_100%] min-w-0 relative h-full" key={index}>
                            <img
                                src={slide.image}
                                alt={slide.imageAlt}
                                width={1920}
                                height={1080}
                                className="w-full h-full object-cover"
                                loading={index === 0 ? "eager" : "lazy"}
                                fetchPriority={index === 0 ? "high" : "auto"}
                                decoding={index === 0 ? "sync" : "async"}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Dark gradient overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 z-10"></div>

            {/* Text Overlay - Synchronized with images */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-5 sm:px-10 sm:py-8 shadow-2xl max-w-2xl mx-4 transition-all duration-500">
                    <h3
                        className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3 uppercase leading-tight tracking-wide text-center"
                        style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8), 0 4px 20px rgba(0,0,0,0.6)' }}
                    >
                        {activeSlide.text}
                    </h3>
                    <p
                        className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 font-medium leading-relaxed text-center"
                        style={{ textShadow: '0 1px 8px rgba(0,0,0,0.7)' }}
                    >
                        {activeSlide.subtext}
                    </p>
                </div>
            </div>

            {/* Navigation dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                {customSlides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => emblaApi?.scrollTo(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 pointer-events-auto ${index === currentIndex
                                ? 'bg-white scale-125'
                                : 'bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroBanner;
