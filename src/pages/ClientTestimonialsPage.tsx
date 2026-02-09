import { Star, Quote, ChevronLeft, ChevronRight, MessageCircle, Award, Users, TrendingUp, Sparkles, Heart, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import heroImg from '@/assets/service4/Gemini_Generated_Image_3qsvb83qsvb83qsv.webp';
import { Helmet } from "react-helmet";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";

const testimonials = [
  {
    name: "Jennifer Rodriguez",
    treatment: "Straumann Clear Aligners Treatment",
    rating: 5,
    text: "I was nervous about getting my teeth straightened, but the team made the entire process so comfortable. My smile transformation exceeded all my expectations!",
    date: "3 weeks ago",
    avatar: "https://i.pravatar.cc/150?img=5",
    category: "Cosmetic Dentistry"
  },
  {
    name: "David Kim",
    treatment: "Dental Implants",
    rating: 5,
    text: "After years of avoiding the dentist, I finally found a practice I trust. Dr. Avneet is incredibly skilled and the staff is wonderful. My implants look and feel completely natural.",
    date: "1 month ago",
    avatar: "https://i.pravatar.cc/150?img=12",
    category: "Restorative Dentistry"
  },
  {
    name: "Maria Santos",
    treatment: "Family Dentistry",
    rating: 5,
    text: "We've been bringing our whole family here for 5 years. The pediatric care is amazing - my kids actually look forward to their dental appointments!",
    date: "2 months ago",
    avatar: "https://i.pravatar.cc/150?img=47",
    category: "Family Dentistry"
  },
  {
    name: "James Patterson",
    treatment: "Emergency Care",
    rating: 5,
    text: "I had a dental emergency on a Saturday and they got me in within an hour. Professional, compassionate care when I needed it most. Highly recommend!",
    date: "3 months ago",
    avatar: "https://i.pravatar.cc/150?img=33",
    category: "Emergency Dentistry"
  },
  {
    name: "Sarah Wilson",
    treatment: "Teeth Whitening",
    rating: 5,
    text: "The teeth whitening results were incredible! My smile is now 8 shades brighter and I feel so much more confident. The entire process was quick and painless.",
    date: "1 week ago",
    avatar: "https://i.pravatar.cc/150?img=15",
    category: "Cosmetic Dentistry"
  },
  {
    name: "Michael Chen",
    treatment: "Root Canal Treatment",
    rating: 5,
    text: "I was terrified about a root canal, but Dr. Avneet made me feel completely at ease. The procedure was painless and the aftercare instructions were clear and helpful.",
    date: "2 weeks ago",
    avatar: "https://i.pravatar.cc/150?img=22",
    category: "General Dentistry"
  },
  {
    name: "Lisa Thompson",
    treatment: "Gum Disease Treatment",
    rating: 5,
    text: "The hygienist was so thorough and educational about my gum health. Thanks to their treatment and maintenance plan, my gums have never been healthier!",
    date: "1 month ago",
    avatar: "https://i.pravatar.cc/150?img=28",
    category: "Periodontics"
  },
  {
    name: "Robert Martinez",
    treatment: "Complete Denture",
    rating: 5,
    text: "After losing my natural teeth, I was devastated. But the team here gave me my smile back with beautiful, comfortable dentures. Life-changing experience!",
    date: "3 months ago",
    avatar: "https://i.pravatar.cc/150?img=41",
    category: "Restorative Dentistry"
  },
];

const ClientTestimonialsPage = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigationWithLoading();
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  const categories = ["All", "Cosmetic Dentistry", "Restorative Dentistry", "Family Dentistry", "Emergency Dentistry", "General Dentistry", "Periodontics"];

  const filteredTestimonials = selectedCategory === "All"
    ? testimonials
    : testimonials.filter(t => t.category === selectedCategory);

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

  useEffect(() => {
    checkScroll();
  }, [filteredTestimonials]);

  useEffect(() => {
    if (!isAutoScrolling) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let scrollPosition = 0;

    const autoScroll = () => {
      scrollPosition += 0.5;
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
    <div className="min-h-screen bg-gradient-to-br mt-3 from-slate-50 via-[#96BBBE]/5 to-[#F38821]/5 relative overflow-hidden">
      <Helmet>
        <title>Patient Reviews | Smile Health Dental Ottawa</title>
        <meta name="description" content="Read real patient reviews and testimonials for Smile Health Dental in Ottawa. See why our patients trust us for their dental care needs." />
      </Helmet>
      <Navigation />

      {/* Floating Decorative Elements */}
      <div className="absolute top-40 left-10 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ background: 'linear-gradient(135deg, #96BBBE, #2B686C)', animation: 'float 8s ease-in-out infinite' }}></div>
      <div className="absolute top-96 right-10 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: 'linear-gradient(135deg, #F38821, #D4A68A)', animation: 'float 10s ease-in-out infinite', animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: 'linear-gradient(135deg, #2B686C, #96BBBE)', animation: 'float 12s ease-in-out infinite', animationDelay: '4s' }}></div>

      {/* Animated Background Elements */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .float-animation {
          animation: float 6s ease-in-out infinite;
        }
        .pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .shimmer-effect {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s ease-in-out infinite;
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        .sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
      `}</style>

      {/* --- HERO: mirror of Insurance/Financing page style --- */}
      <section className="relative lg:py-48 overflow-hidden z-10">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Comfortable dental environment"
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(30%)' }}
          />
          <div className="absolute inset-0 mix-blend-multiply" style={{ backgroundColor: 'rgba(205, 146, 115, 0.85)' }}></div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(205, 146, 115, 0.85), rgba(205, 146, 115, 0.7), transparent)' }}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-sm mb-8" style={{ borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.05)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-90">Patient Stories</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-8 leading-tight">
              <span className="block text-white">What Our Patients</span>
              <span className="block italic font-light" style={{ color: 'rgba(255,255,255,0.95)' }}>Are Saying — Real stories, real smiles.</span>
            </h1>

            <p className="text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Discover why thousands of patients choose Smile Health Dental for compassionate care and excellent results.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                className="h-14 px-10 rounded-full text-white text-lg font-semibold shadow-xl"
                style={{ backgroundColor: '#2B686C' }}
              >
                Read Reviews
              </Button>
              <Button
                className="h-14 px-10 rounded-full text-lg font-semibold border-2 bg-white"
                style={{ borderColor: '#2B686C', color: '#2B686C' }}
              >
                Share Your Story <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Premium Design */}
      <section className="px-6 py-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, label: "Total Patients Served", value: "5,000+", color: brandBlue, gradientFrom: '#2B686C', gradientTo: '#96BBBE' },
              { icon: Award, label: "Average Rating", value: "4.9★", color: brandOrange, gradientFrom: '#F38821', gradientTo: '#D4A68A' },
              { icon: TrendingUp, label: "5-Star Reviews", value: "98%", color: brandBlue, gradientFrom: '#96BBBE', gradientTo: '#2B686C' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="relative rounded-3xl p-8 md:p-10 border backdrop-blur-lg overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderColor: `${stat.color}25`,
                  boxShadow: `0 8px 32px ${stat.color}12`
                }}
              >
                {/* Gradient accent line at top */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(90deg, ${stat.gradientFrom}, ${stat.gradientTo})` }}
                ></div>

                <div className="relative z-10">
                  {/* Icon with gradient background */}
                  <div className="mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${stat.gradientFrom}, ${stat.gradientTo})`,
                        boxShadow: `0 8px 20px ${stat.color}30`
                      }}
                    >
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">
                    {stat.label}
                  </p>
                  <p className="text-3xl md:text-4xl font-black" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rating Summary - Soothing Design */}
      <section className="py-12 px-6 bg-gradient-to-r from-[#F38821]/8 via-white to-[#96BBBE]/8 relative overflow-hidden">
        {/* Decorative dots - soothing orange */}
        <div className="absolute top-10 left-1/4 w-2 h-2 rounded-full" style={{ backgroundColor: '#D4A68A', opacity: 0.6 }}></div>
        <div className="absolute top-20 right-1/4 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#96BBBE', opacity: 0.5 }}></div>
        <div className="absolute bottom-16 left-1/3 w-2 h-2 rounded-full" style={{ backgroundColor: '#F38821', opacity: 0.5 }}></div>
        <div className="absolute bottom-12 right-1/3 w-1 h-1 rounded-full" style={{ backgroundColor: '#2B686C', opacity: 0.4 }}></div>

        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl p-10 md:p-14 text-gray-900 text-center border overflow-hidden relative backdrop-blur-md"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.9))',
              borderColor: `${brandBlue}20`,
              boxShadow: `0 20px 60px rgba(43, 104, 108, 0.08)`
            }}
          >
            {/* Gradient accent line at top */}
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ background: `linear-gradient(90deg, ${brandBlue}, ${brandOrange}, ${brandBlue})` }}
            ></div>

            <div className="relative z-10 space-y-8">
              {/* Header with hearts */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${brandOrange}, #D4A68A)` }}>
                  <Heart className="w-4 h-4 fill-current text-white" />
                </div>
                <p className="text-sm font-bold uppercase tracking-[0.25em]" style={{ color: brandOrange }}>Loved by Our Patients</p>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${brandOrange}, #D4A68A)` }}>
                  <Heart className="w-4 h-4 fill-current text-white" />
                </div>
              </div>

              {/* Rating display */}
              <div className="space-y-5">
                <div className="relative inline-block">
                  <p className="text-6xl md:text-7xl font-black" style={{ color: brandBlue }}>
                    4.9<span className="text-3xl md:text-4xl opacity-60">/5.0</span>
                  </p>
                </div>

                {/* Stars - soothing orange */}
                <div className="flex justify-center gap-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="relative">
                      <Star className="w-10 h-10 md:w-12 md:h-12 fill-current drop-shadow-sm" style={{ color: '#D4A68A' }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats footer */}
              <div className="pt-8 border-t" style={{ borderColor: `${brandBlue}15` }}>
                <p className="text-lg md:text-xl font-semibold text-gray-800">
                  Based on <span className="font-black text-3xl" style={{ color: brandOrange }}>487</span> verified patient reviews
                </p>
                <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: brandBlue }}>G</div>
                    Google
                  </span>
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: brandOrange }}>f</div>
                    Facebook
                  </span>
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: brandBlue }}>Y</div>
                    Yelp
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-10 px-6 bg-gradient-to-r from-slate-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-gray-700 text-sm font-bold uppercase tracking-widest mb-6 drop-shadow-sm">Filter by Service</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category, idx) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setIsAutoScrolling(false);
                }}
                className="relative px-7 py-3 rounded-full font-semibold border-2 shadow-md"
                style={{
                  background: selectedCategory === category
                    ? `linear-gradient(135deg, ${brandBlue}, #96BBBE)`
                    : 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(241,245,249,0.95))',
                  color: selectedCategory === category ? 'white' : '#4b5563',
                  border: `2px solid ${selectedCategory === category ? brandBlue : '#e2e8f0'}`,
                  boxShadow: selectedCategory === category ? `0 6px 16px ${brandBlue}25` : '0 2px 8px rgba(0,0,0,0.04)',
                }}
              >
                <span>{category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-10 px-6 bg-gradient-to-r from-[#96BBBE]/10 via-slate-50 to-[#96BBBE]/10">
        <div className="max-w-7xl mx-auto">
          <div className="relative flex items-center justify-center w-full">
            {/* Left Arrow */}
            {canScrollLeft && (
              <button
                onClick={() => scroll("left")}
                className="absolute z-10 p-3 rounded-full shadow-lg bg-white border-2 left-[calc(50%_-_50vw_+_0.5rem)] md:left-[calc(50%_-_50vw_+_1rem)]"
                style={{ backgroundColor: 'white', borderColor: brandBlue, color: brandBlue }}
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
              style={{
                scrollBehavior: 'smooth',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                paddingLeft: '3rem',
                paddingRight: '3rem',
              }}
            >
              <style>{`
                .testimonial-scroll::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              {filteredTestimonials.length > 0 ? (
                filteredTestimonials.map((testimonial, index) => (
                  <div key={index} className="flex-shrink-0 w-[340px]">
                    <div
                      className="rounded-3xl h-full border overflow-hidden relative backdrop-blur-md"
                      style={{
                        background: 'rgba(255, 255, 255, 0.95)',
                        borderColor: index % 2 === 0 ? `${brandBlue}20` : `${brandOrange}20`,
                        boxShadow: `0 8px 32px rgba(43, 104, 108, 0.06)`
                      }}
                    >
                      {/* Gradient accent line at top */}
                      <div
                        className="absolute top-0 left-0 right-0 h-1"
                        style={{
                          background: index % 2 === 0
                            ? `linear-gradient(90deg, ${brandBlue}, ${brandOrange})`
                            : `linear-gradient(90deg, ${brandOrange}, ${brandBlue})`
                        }}
                      ></div>

                      <div className="relative z-10 p-8 h-full flex flex-col">
                        {/* Rating and Quote */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex gap-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-current drop-shadow-sm" style={{ color: '#D4A68A' }} />
                            ))}
                          </div>
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{
                              background: `linear-gradient(135deg, ${brandBlue}20, ${brandOrange}20)`,
                              boxShadow: `0 4px 12px ${brandBlue}12`
                            }}
                          >
                            <Quote className="w-5 h-5" style={{ color: brandOrange }} />
                          </div>
                        </div>

                        {/* Testimonial text */}
                        <p className="text-gray-700 mb-6 leading-relaxed italic flex-grow text-base font-medium">
                          "{testimonial.text}"
                        </p>

                        {/* Category badge */}
                        <div className="inline-block mb-6">
                          <span
                            className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border"
                            style={{
                              background: `linear-gradient(135deg, ${brandOrange}15, ${brandOrange}08)`,
                              color: brandOrange,
                              borderColor: `${brandOrange}30`,
                              boxShadow: `0 2px 8px ${brandOrange}10`
                            }}
                          >
                            {testimonial.category}
                          </span>
                        </div>

                        {/* Author info */}
                        <div className="border-t pt-6 flex items-center gap-4" style={{ borderColor: `${brandBlue}12` }}>
                          <div className="relative">
                            <img
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              className="w-14 h-14 rounded-full object-cover border-2 shadow-lg relative z-10"
                              style={{ borderColor: 'white' }}
                            />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-base">{testimonial.name}</div>
                            <div className="text-sm font-semibold" style={{ color: brandBlue }}>
                              {testimonial.treatment}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">{testimonial.date}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="w-full text-center py-6">
                  <p className="text-gray-500 text-lg">No testimonials found for this category.</p>
                </div>
              )}
            </div>

            {/* Right Arrow */}
            {canScrollRight && (
              <button
                onClick={() => scroll("right")}
                className="absolute z-10 p-3 rounded-full shadow-lg bg-white border-2 right-[calc(50%_-_50vw_+_0.5rem)] md:left-auto md:right-[calc(50%_-_50vw_+_1rem)]"
                style={{ backgroundColor: 'white', borderColor: brandBlue, color: brandBlue }}
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Real Google Reviews Section */}
      <GoogleReviewsSection />

      {/* Social Proof - Soothing Design */}
      <section className="py-12 px-6 bg-gradient-to-r from-[#F38821]/8 via-white to-[#96BBBE]/8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] mb-4" style={{ color: brandOrange }}>Trusted Everywhere</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 drop-shadow-sm">
              Trusted By Patients On <span style={{ color: brandOrange }}>Leading Platforms</span>
            </h2>
            <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto font-medium">Join thousands of satisfied patients who share their experiences across the web</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Google', icon: 'G', rating: 4.9, color: brandBlue, reviews: '250+' },
              { name: 'Facebook', icon: 'f', rating: 4.8, color: brandOrange, reviews: '180+' },
              { name: 'Yelp', icon: 'Y', rating: 4.9, color: brandBlue, reviews: '57+' }
            ].map((platform, idx) => (
              <div
                key={idx}
                className="relative rounded-3xl p-10 border overflow-hidden backdrop-blur-md"
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderColor: idx === 1 ? `${brandOrange}25` : `${brandBlue}25`,
                  boxShadow: idx === 1 ? `0 8px 32px ${brandOrange}10` : `0 8px 32px ${brandBlue}10`
                }}
              >
                {/* Gradient accent at top */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: idx === 1
                      ? `linear-gradient(90deg, ${brandOrange}, #D4A68A)`
                      : `linear-gradient(90deg, ${brandBlue}, #96BBBE)`
                  }}
                ></div>

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg"
                      style={{
                        background: idx === 1
                          ? `linear-gradient(135deg, ${brandOrange}, #D4A68A)`
                          : `linear-gradient(135deg, ${brandBlue}, #96BBBE)`,
                        color: 'white',
                        boxShadow: idx === 1 ? `0 8px 20px ${brandOrange}30` : `0 8px 20px ${brandBlue}30`
                      }}
                    >
                      {platform.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{platform.name}</h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 fill-current ${i < 4 ? '' : platform.icon === 'f' ? 'opacity-40' : ''}`}
                            style={{ color: '#D4A68A' }}
                          />
                        ))}
                      </div>
                      <span className="text-3xl font-black" style={{ color: idx === 1 ? brandOrange : brandBlue }}>{platform.rating}</span>
                    </div>
                    <p className="text-sm text-gray-500">Based on {platform.reviews} reviews</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Premium Design */}
      <section className="relative py-20 px-6 overflow-hidden bg-gradient-to-br from-[#96BBBE]/10 via-white to-[#F38821]/10">
        {/* Decorative Elements */}
        <div className="absolute top-10 right-20 w-64 h-64 rounded-full blur-3xl float-animation" style={{ background: 'linear-gradient(135deg, rgba(150, 187, 190, 0.2), rgba(43, 104, 108, 0.1))', animationDelay: '1s' }}></div>
        <div className="absolute -bottom-10 left-10 w-80 h-80 rounded-full blur-3xl float-animation" style={{ background: 'linear-gradient(135deg, rgba(205, 146, 115, 0.2), rgba(212, 166, 138, 0.1))', animationDelay: '3s' }}></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Icon badge */}
          <div
            className="inline-block mb-8 p-4 rounded-2xl shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${brandBlue}15, ${brandOrange}15)`,
              boxShadow: `0 8px 32px ${brandBlue}15`
            }}
          >
            <MessageCircle className="w-8 h-8" style={{ color: brandOrange }} />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-gray-900 leading-tight">
            Ready for Your <span style={{ color: brandBlue }}>Perfect Smile</span>?
          </h2>

          <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join our family of satisfied patients and experience the difference that exceptional dental care can make in your life.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Button
              className="h-14 px-10 rounded-2xl font-bold text-white shadow-lg text-lg"
              style={{
                background: `linear-gradient(135deg, ${brandOrange}, #D4A68A)`,
                boxShadow: `0 8px 24px ${brandOrange}30`
              }}
              onClick={() => navigate('/#emergency-form')}
            >
              <span className="flex items-center gap-2">
                Book Your Appointment
                <ArrowRight className="w-5 h-5" />
              </span>
            </Button>

            <Button
              className="h-14 px-10 rounded-2xl font-bold shadow-lg text-lg bg-white"
              style={{
                border: `2px solid ${brandBlue}`,
                color: brandBlue,
              }}
              variant="outline"
            >
              <span>Get in Touch</span>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ClientTestimonialsPage;
