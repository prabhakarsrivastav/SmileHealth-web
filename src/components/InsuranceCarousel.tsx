import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import tdInsurance from "@/assets/insurance/td_insurance.webp";
import canadaLife from "@/assets/insurance/Canada Life/Canada Life_idREak8JUi_1.webp";
import manulife from "@/assets/insurance/Manulife Philippines/Manulife Philippines_id2iPoBEDG_0.webp";
import sunLife from "@/assets/insurance/Sun Life Global Investments/Sun Life Global Investments_idaAZysAmA_0.webp";
import rbcInsurance from "@/assets/insurance/RBC Insurance/RBC Insurance_idZwlsiXXC_0.webp";
import greenShield from "@/assets/insurance/GreenShield/GreenShield_idobpZNwJz_0.webp";

const insuranceProviders = [
  { name: "TD Insurance", logo: tdInsurance },
  { name: "Canada Life", logo: canadaLife },
  { name: "Manulife", logo: manulife },
  { name: "Sun Life", logo: sunLife },
  { name: "RBC Insurance", logo: rbcInsurance },
  { name: "GreenShield", logo: greenShield },
];

const InsuranceCarousel = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setIsAutoScrolling(false); // Pause auto-scroll when user clicks
      setTimeout(checkScroll, 300);
      setTimeout(() => setIsAutoScrolling(true), 5000); // Resume after 5 seconds of inactivity
    }
  };

  // Auto-scroll animation
  useEffect(() => {
    if (!isAutoScrolling) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let scrollPosition = 0;

    const autoScroll = () => {
      scrollPosition += 1;
      const { scrollWidth, clientWidth } = container;

      // Reset to start when reaching the end
      if (scrollPosition >= scrollWidth - clientWidth) {
        scrollPosition = 0;
      }

      container.scrollLeft = scrollPosition;
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    animationFrameId = requestAnimationFrame(autoScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isAutoScrolling]);

  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-6 sm:mb-8 text-gray-900">
            Direct Billing to Insurance
          </h2>

          <div className="relative flex items-center justify-center gap-2 sm:gap-4 w-full">
            {/* Left Arrow - Hidden on mobile */}
            {canScrollLeft && (
              <button
                onClick={() => scroll("left")}
                className="hidden sm:flex absolute z-10 p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all flex-shrink-0 hover:scale-110 left-[calc(50%_-_50vw_+_0.5rem)] md:left-[calc(50%_-_50vw_+_1rem)]"
                style={{ backgroundColor: '#F38821', color: 'white' }}
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* Carousel Container */}
            <div
              ref={scrollContainerRef}
              onScroll={checkScroll}
              className="flex gap-4 sm:gap-8 lg:gap-12 overflow-x-auto px-4 sm:px-12 lg:px-20 py-6 sm:py-8 w-full"
              style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {insuranceProviders.map((provider, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center flex-shrink-0 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 bg-white rounded-xl sm:rounded-2xl border-2 border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105 min-w-[140px] sm:min-w-[160px] lg:min-w-[180px] overflow-hidden"
                >
                  <img
                    src={provider.logo}
                    alt=""
                    width={120}
                    height={40}
                    className="h-10 sm:h-12 lg:h-14 w-auto object-contain max-w-full block"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `<span class="text-sm font-semibold text-gray-700">${provider.name}</span>`;
                      }
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Right Arrow - Hidden on mobile */}
            {canScrollRight && (
              <button
                onClick={() => scroll("right")}
                className="hidden sm:flex absolute z-10 p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all flex-shrink-0 hover:scale-110 right-[calc(50%_-_50vw_+_0.5rem)] md:right-[calc(50%_-_50vw_+_1rem)]"
                style={{ backgroundColor: '#F38821', color: 'white' }}
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>

          {/* Mobile scroll indicator */}
          <div className="flex sm:hidden justify-center mt-4 gap-2">
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <span>←</span>
              <span>Swipe to see more</span>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceCarousel;

// Add global styles to hide scrollbar and SVG text
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    /* Hide text in SVG logos */
    img[src*=".svg"] text,
    img[src*=".svg"] tspan {
      display: none !important;
      visibility: hidden !important;
    }
  `;
  if (!document.head.querySelector('style[data-insurance-carousel]')) {
    style.setAttribute('data-insurance-carousel', 'true');
    document.head.appendChild(style);
  }
}
