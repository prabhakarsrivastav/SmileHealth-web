import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { fetchGoogleReviews, GoogleReview } from "@/lib/googlePlaces";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "./ui/button";

const GoogleReviewsSection = () => {
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [rating, setRating] = useState(4.9);
  const [totalReviews, setTotalReviews] = useState(227);
  const [loading, setLoading] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
    dragFree: true
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const loadReviews = async () => {
      const data = await fetchGoogleReviews();
      if (data && data.reviews && data.reviews.length > 1) {
        setRating(data.rating);
        setTotalReviews(data.user_ratings_total);
        setReviews(data.reviews);
      } else {
        // Clear reviews if API fails
        setReviews([]);
      }
      setLoading(false);
    };

    loadReviews();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${index < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ));
  };

  if (!loading && reviews.length === 0) {
    return null; // Don't render the section if there are no reviews
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-6 bg-white px-6 py-2 rounded-full shadow-sm border border-gray-100">
            {/* Google logo as inline SVG to avoid third-party cookies */}
            <svg className="h-6" viewBox="0 0 272 92" xmlns="http://www.w3.org/2000/svg">
              <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#EA4335" />
              <path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#FBBC05" />
              <path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" fill="#4285F4" />
              <path d="M225 3v65h-9.5V3h9.5z" fill="#34A853" />
              <path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" fill="#EA4335" />
              <path d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z" fill="#4285F4" />
            </svg>
            <span className="text-xl font-medium text-gray-700">Reviews</span>
          </div>

          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-6xl font-black text-gray-900 tracking-tighter">{rating.toFixed(1)}</span>
              <div className="flex flex-col items-start">
                <div className="flex gap-1 mb-1">
                  {renderStars(5)}
                </div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{totalReviews} Verified Reviews</p>
              </div>
            </div>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Hear From Our <br className="hidden sm:block" />
            <span className="text-[#2B686C] relative">
              Happy Patients
              <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#F38821]/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span>
          </h2>
        </div>

        {/* Loading State - Skeleton Grid for CLS Prevention */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
            {[1, 2, 3].map((_, i) => (
              <div 
                key={i} 
                className={`bg-white rounded-3xl shadow-lg p-8 flex flex-col border border-gray-100 animate-pulse h-[450px] sm:h-[360px] ${
                  i === 1 ? 'hidden sm:flex' : i === 2 ? 'hidden lg:flex' : 'flex'
                }`}
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((_, j) => (
                      <div key={j} className="w-4 h-4 bg-gray-200 rounded-full"></div>
                    ))}
                  </div>
                  <div className="w-16 h-3 bg-gray-200 rounded-md"></div>
                </div>
                
                <div className="flex-1 space-y-3 mb-8">
                  <div className="h-4 bg-gray-200 rounded-md w-11/12"></div>
                  <div className="h-4 bg-gray-200 rounded-md w-5/6"></div>
                  <div className="h-4 bg-gray-200 rounded-md w-full"></div>
                  <div className="h-4 bg-gray-200 rounded-md w-4/5"></div>
                  <div className="h-4 bg-gray-200 rounded-md w-2/3"></div>
                </div>
                
                <div className="flex items-center gap-4 pt-6 border-t border-gray-50 mt-auto">
                  <div className="w-14 h-14 rounded-full bg-gray-200 flex-shrink-0"></div>
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="h-4 bg-gray-200 rounded-md w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded-md w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative">
            {/* Carousel Navigation */}
            <div className="absolute top-1/2 -left-4 -right-4 -translate-y-1/2 flex justify-between z-20 pointer-events-none md:-left-6 md:-right-6">
              <Button
                onClick={scrollPrev}
                variant="outline"
                size="icon"
                className="w-12 h-12 rounded-full bg-white shadow-xl hover:bg-gray-50 border-gray-200 pointer-events-auto transition-transform active:scale-95"
              >
                <ChevronLeft className="w-6 h-6 text-[#2B686C]" />
              </Button>
              <Button
                onClick={scrollNext}
                variant="outline"
                size="icon"
                className="w-12 h-12 rounded-full bg-white shadow-xl hover:bg-gray-50 border-gray-200 pointer-events-auto transition-transform active:scale-95"
              >
                <ChevronRight className="w-6 h-6 text-[#2B686C]" />
              </Button>
            </div>

            {/* Embla Viewport */}
            <div className="embla overflow-hidden" ref={emblaRef}>
              <div className="embla__container flex">
                {reviews.map((review, index) => {
                  const initials = review.author_name
                    .split(' ')
                    .map(n => n[0])
                    .join('')
                    .toUpperCase()
                    .substring(0, 2);

                  return (
                    <div
                      key={index}
                      className="embla__slide flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-3 py-6"
                    >
                      <div className="h-full bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 flex flex-col border border-gray-100 group relative overflow-hidden">
                        {/* Decorative Quote Icon */}
                        <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500">
                          <Quote className="w-32 h-32" />
                        </div>

                        {/* Rating & Date */}
                        <div className="flex justify-between items-center mb-6">
                          <div className="flex gap-0.5">
                            {renderStars(review.rating)}
                          </div>
                          <span className="text-xs font-medium text-gray-400 uppercase tracking-tighter">
                            {review.relative_time_description}
                          </span>
                        </div>

                        {/* Review Text */}
                        <div className="flex-1 mb-8 relative">
                          <p className="text-gray-700 text-base leading-relaxed line-clamp-6 italic">
                            "{review.text}"
                          </p>
                        </div>

                        {/* Profile Footer */}
                        <div className="flex items-center gap-4 pt-6 border-t border-gray-50 mt-auto">
                          {review.profile_photo_url ? (
                            <img
                              src={review.profile_photo_url}
                              alt={review.author_name}
                              width={56}
                              height={56}
                              loading="lazy"
                              className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                              referrerPolicy="no-referrer"
                              crossOrigin="anonymous"
                              onError={(e) => {
                                // Fallback to initials if image fails to load
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                                target.nextElementSibling?.classList.remove('hidden');
                              }}
                            />
                          ) : null}
                          <div className={`w-14 h-14 rounded-full bg-gradient-to-br from-[#2B686C] to-[#458e94] flex items-center justify-center text-white font-bold text-xl shadow-md ${review.profile_photo_url ? 'hidden' : ''}`}>
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-bold text-gray-900 truncate text-lg tracking-tight">{review.author_name}</h3>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[#F38821] uppercase tracking-widest">Verified Patient</span>
                            </div>
                          </div>
                        </div>

                        {/* Google Logo Backdrop */}
                        <div className="absolute bottom-6 right-8 opacity-20 group-hover:opacity-40 transition-opacity">
                          <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CTA Buttons */}
        <div className="text-center mt-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* See All Reviews Button */}
            <a
              href="https://www.google.com/maps/place/Smile+Health+Dental/@45.3283092,-75.7972749,17z/data=!4m8!3m7!1s0x4cce0771ce3ee7d3:0xfb43530dd65a14d4!8m2!3d45.3283092!4d-75.7947!9m1!1b1!16s%2Fg%2F1tdfh8dz"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-[#2B686C] font-bold rounded-2xl border-2 border-[#2B686C] hover:bg-[#2B686C] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>See All {totalReviews} Reviews</span>
            </a>

            {/* Share Your Experience Button */}
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJ0-c-znEHzkwR1Fpm3DVGtA8"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#2B686C] text-white font-bold rounded-2xl hover:bg-[#1f4a4d] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              <span>Share Your Experience</span>
              <Star className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500 font-medium tracking-wide">Join our community of happy patients on Google</p>
        </div>
      </div>

      <style>{`
        .embla__slide {
          user-select: none;
        }
      `}</style>
    </section>
  );
};

export default GoogleReviewsSection;
