import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import heroFamily1 from "@/assets/hero/asian-family.webp";
import heroSeniors from "@/assets/hero/old-family.webp";
import heroKids from "@/assets/hero/white-family.webp";
import heroFamily2 from "@/assets/hero/modern_punjabi_family.webp";

const defaultImages = [
    { src: heroFamily1, alt: "Family dental care with multi-generational patients" },
    { src: heroSeniors, alt: "Gentle dental care for seniors" },
    { src: heroKids, alt: "Friendly pediatric dentistry for children" },
    { src: heroFamily2, alt: "Comprehensive family dentistry for all ages" }
];

interface HeroImageCarouselProps {
    images?: { src: string; alt: string }[];
}

export const HeroImageCarousel = ({ images }: HeroImageCarouselProps) => {
    // Use CMS images if provided and not empty, otherwise fallback to defaults
    const displayImages = (images && images.length > 0) ? images : defaultImages;
    
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;

        // Auto-scroll every 4 seconds to match TextCarousel
        const interval = setInterval(scrollNext, 4000);
        return () => clearInterval(interval);
    }, [emblaApi, scrollNext]);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden" ref={emblaRef}>
            <div className="flex w-full h-full">
                {displayImages.map((img, index) => (
                    <div className="flex-[0_0_100%] min-w-0 relative h-full" key={index}>
                        <img
                            src={img.src}
                            alt={img.alt || "Dental Clinic"}
                            width={1200}
                            height={800}
                            fetchPriority={index === 0 ? "high" : "auto"}
                            loading={index === 0 ? "eager" : "lazy"}
                            className="w-full h-full object-cover"
                            style={{ objectPosition: 'center 25%' }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
