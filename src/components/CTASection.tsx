import { Button } from "@/components/ui/button";
import { Calendar, Phone, MapPin } from "lucide-react";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";

const CTASection = ({ data }: { data?: any }) => {
  const navigate = useNavigationWithLoading();
  const deepBlue = '#0d4563';
  const brandBlue = 'var(--primary-brand, #2B686C)';
  const brandOrange = 'var(--secondary-brand, #F38821)';

  const title = data?.title || "Ready to Transform Your Smile?";
  const subtitle = data?.subtitle || "Request an Appointment today and take the first step toward optimal oral health. New patients are always welcome!";
  const buttonText = data?.buttonText || "Request an Appointment";

  return (
    <section className="py-10 sm:py-12 lg:py-14 relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${deepBlue} 0%, #1a4d7a 100%)` }}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full -ml-32 sm:-ml-48 -mt-32 sm:-mt-48" style={{ backgroundColor: '#ffffff' }}></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full -mr-32 sm:-mr-48 -mb-32 sm:-mb-48" style={{ backgroundColor: '#ffffff' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 sm:mb-6 text-white">
            {title}
          </h2>
          <p className="text-base sm:text-lg lg:text-xl mb-10 sm:mb-12 text-white/90 max-w-3xl mx-auto">
            {subtitle}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
            <div className="rounded-2xl p-5 sm:p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', border: `2px solid ${brandBlue}40` }}>
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${brandOrange}30` }}>
                <Phone className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: brandOrange }} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">Call Us</h3>
              <a href="tel:6132250225" className="text-base sm:text-lg hover:underline text-white/90">
                613-225-0225
              </a>
            </div>
            <div
              className="rounded-2xl p-5 sm:p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm cursor-pointer"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', border: `2px solid ${brandBlue}40` }}
              onClick={() => navigate('/#emergency-form')}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${brandOrange}30` }}>
                <Calendar className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: brandOrange }} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">{buttonText}</h3>
              <p className="text-sm text-white/80">24/7 Scheduling</p>
            </div>
            <div className="rounded-2xl p-5 sm:p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm sm:col-span-2 lg:col-span-1" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', border: `2px solid ${brandBlue}40` }}>
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${brandOrange}30` }}>
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: brandOrange }} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">Visit Us</h3>
              <p className="text-sm text-white/80">888 Meadowlands Drive East, Ottawa</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

          </div>

          <p className="mt-8 text-sm sm:text-base text-white/80 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <span>✓ New patient special offers available</span>
            <span className="hidden sm:inline">•</span>
            <span>✓ Same-day appointments</span>
            <span className="hidden sm:inline">•</span>
            <span>✓ Flexible payment options</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
