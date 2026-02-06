import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Jennifer Rodriguez",
    treatment: "Straumann Clear Aligners Treatment",
    rating: 5,
    text: "I was nervous about getting my teeth straightened, but the team made the entire process so comfortable. My smile transformation exceeded all my expectations!",
    date: "3 weeks ago",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "David Kim",
    treatment: "Dental Implants",
    rating: 5,
    text: "After years of avoiding the dentist, I finally found a practice I trust. Dr. Chen is incredibly skilled and the staff is wonderful. My implants look and feel completely natural.",
    date: "1 month ago",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Maria Santos",
    treatment: "Family Dentistry",
    rating: 5,
    text: "We've been bringing our whole family here for 5 years. The pediatric care is amazing - my kids actually look forward to their dental appointments!",
    date: "2 months ago",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "James Patterson",
    treatment: "Emergency Care",
    rating: 5,
    text: "I had a dental emergency on a Saturday and they got me in within an hour. Professional, compassionate care when I needed it most. Highly recommend!",
    date: "3 months ago",
    avatar: "https://i.pravatar.cc/150?img=33",
  },
];

const TestimonialsSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setIsAutoScrolling(false);
      setTimeout(checkScroll, 300);
      setTimeout(() => setIsAutoScrolling(true), 5000);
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
      scrollPosition += 0.8;
      const { scrollWidth, clientWidth } = container;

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
    <section className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14" style={{ background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 244, 230, 0.5) 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 max-w-3xl mx-auto relative">
          <p className="orange-minimalist font-bold tracking-widest uppercase mb-3 text-xs sm:text-sm">
            Patient Stories
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
            Real Patients, Real Results
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Don't just take our word for it. Here's what our patients have to say about their experience at Smile Health Dental.
          </p>
        </div>

        {/* Rating Summary */}
        <div className="text-white rounded-2xl p-6 sm:p-8 lg:p-10 max-w-2xl mx-auto mb-12 sm:mb-16 text-center shadow-xl hover:shadow-2xl transition-shadow duration-300" style={{ backgroundImage: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }}>
          <div className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-2">4.9</div>
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 fill-current" style={{ color: '#FFD700' }} />
            ))}
          </div>
          <div className="text-base sm:text-lg">Based on 487 verified reviews</div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative flex items-center justify-center gap-4 w-full">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute z-10 p-3 rounded-full shadow-lg transition-all flex-shrink-0 hover:scale-110 left-[calc(50%_-_50vw_+_0.5rem)] md:left-[calc(50%_-_50vw_+_1rem)]"
              style={{
                backgroundColor: brandBlue,
                color: 'white',
              }}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Carousel Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto py-4 w-full"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none', paddingLeft: '5rem', paddingRight: '5rem' }}
          >
            <style>{`
              .testimonial-scroll::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-80">
                <Card className="border-2 h-full hover:shadow-xl transition-all" style={{ borderColor: brandBlue + '30' }}>
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#FFD700' }} />
                        ))}
                      </div>
                      <Quote className="w-6 h-6" style={{ color: brandBlue + '40' }} />
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed italic flex-grow text-sm">"{testimonial.text}"</p>
                    <div className="border-t border-gray-200 pt-4 flex items-center gap-3">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={48}
                        height={48}
                        loading="lazy"
                        className="w-12 h-12 rounded-full object-cover border-2"
                        style={{ borderColor: brandBlue }}
                      />
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 text-sm">{testimonial.name}</div>
                        <div className="text-xs" style={{ color: brandBlue }}>
                          {testimonial.treatment}
                        </div>
                        <div className="text-xs text-gray-500">{testimonial.date}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute z-10 p-3 rounded-full shadow-lg transition-all flex-shrink-0 hover:scale-110 right-[calc(50%_-_50vw_+_0.5rem)] md:right-[calc(50%_-_50vw_+_1rem)]"
              style={{
                backgroundColor: brandBlue,
                color: 'white',
              }}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <p className="text-gray-600 mb-6 sm:mb-8 text-xs sm:text-sm font-medium uppercase tracking-widest">Trusted by thousands on</p>
          <div className="flex justify-center gap-4 sm:gap-6 lg:gap-8 flex-wrap max-w-4xl mx-auto">
            {/* Google */}
            <div className="flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ backgroundColor: '#2B686C', color: 'white' }} onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 20px 40px rgba(43, 104, 108, 0.4)')} onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)')}>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-white/90 mb-2">Google</p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" style={{ color: '#FFD700' }} />
                    ))}
                  </div>
                  <span className="font-bold text-xl sm:text-2xl text-white">4.9</span>
                </div>
              </div>
            </div>

            {/* Facebook */}
            <div className="flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ backgroundColor: '#96BBBE', color: 'white' }} onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 20px 40px rgba(150, 187, 190, 0.4)')} onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)')}>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-white/90 mb-2">Facebook</p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 sm:w-5 sm:h-5 ${i < 4 ? 'fill-current' : 'fill-white/30'}`} style={{ color: i < 4 ? '#FFD700' : undefined }} />
                    ))}
                  </div>
                  <span className="font-bold text-xl sm:text-2xl text-white">4.8</span>
                </div>
              </div>
            </div>

            {/* Yelp */}
            <div className="flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ backgroundColor: '#F38821', color: 'white' }} onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 20px 40px rgba(243, 136, 33, 0.4)')} onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)')}>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-white/90 mb-2">Yelp</p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" style={{ color: '#FFD700' }} />
                    ))}
                  </div>
                  <span className="font-bold text-xl sm:text-2xl text-white">4.9</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
