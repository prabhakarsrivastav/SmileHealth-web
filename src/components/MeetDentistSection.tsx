import { Button } from "@/components/ui/button";
import { Stethoscope, Smile, Shield, Star } from "lucide-react";
import doctorImage from "@/assets/doctorimage.webp";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";

const MeetDentistSection = ({ data }: { data?: any }) => {
  const navigate = useNavigationWithLoading();
  const brandBlue = 'var(--primary-brand, #2B686C)';
  const brandOrange = 'var(--secondary-brand, #F38821)';

  const title = data?.title || "Dr. Avneet Dhaliwal";
  const subtitle = data?.subtitle || "Meet Our Dentist";
  const content = data?.content || "Dr. Avneet Dhaliwal is a compassionate, skilled dentist dedicated to enhancing patient comfort and providing comprehensive dental care for families. With advanced training in restorative and cosmetic dentistry, Dr. Avneet focuses on creating natural-looking, long-lasting results that transform smiles and boost confidence.";
  const image = data?.image || doctorImage;

  return (
    <section id="meet-dentist" className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 bg-white relative overflow-hidden">
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundImage: `linear-gradient(90deg, transparent, ${brandBlue}, transparent)` }}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header - Mobile First */}
        <div className="text-center lg:hidden mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-1 w-8 rounded-full" style={{ backgroundColor: brandOrange }}></div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: brandOrange }}>{subtitle}</span>
            <div className="h-1 w-8 rounded-full" style={{ backgroundColor: brandOrange }}></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-base sm:text-lg font-semibold" style={{ color: brandBlue }}>DDS | Family & Cosmetic Dentistry</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative group order-1">
            {/* Image with frame */}
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 border-2 sm:border-4" style={{ borderColor: `${brandBlue}20` }}>
                <img
                  src={image}
                  alt={title}
                  width={500}
                  height={600}
                  loading="lazy"
                  className="w-full h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Experience badge */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${brandBlue}20` }}>
                    <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: brandBlue }} />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-900">15+ Years</p>
                    <p className="text-xs text-gray-600">Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-5 sm:space-y-6 order-2">
            {/* Header - Desktop Only */}
            <div className="hidden lg:block space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-1 w-8 rounded-full" style={{ backgroundColor: brandOrange }}></div>
                <span className="text-sm font-bold uppercase tracking-widest" style={{ color: brandOrange }}>{subtitle}</span>
              </div>
              <h2 className="text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">{title}</h2>
              <p className="text-xl font-semibold" style={{ color: brandBlue }}>DDS | Family & Cosmetic Dentistry</p>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              {content}
            </p>

            {/* Three Key Points */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex gap-3 sm:gap-4 items-start p-3 sm:p-4 rounded-xl bg-gradient-to-r from-blue-50/50 to-transparent hover:from-blue-50 transition-colors duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${brandBlue}20` }}>
                  <Smile className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: brandBlue }} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Beautiful Natural Smiles</h4>
                  <p className="text-xs sm:text-sm text-gray-600">Creating stunning results that look and feel completely natural</p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start p-3 sm:p-4 rounded-xl bg-gradient-to-r from-orange-50/50 to-transparent hover:from-orange-50 transition-colors duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${brandOrange}20` }}>
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: brandOrange }} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Advanced Techniques</h4>
                  <p className="text-xs sm:text-sm text-gray-600">Latest technology and methods for optimal oral health</p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start p-3 sm:p-4 rounded-xl bg-gradient-to-r from-blue-50/50 to-transparent hover:from-blue-50 transition-colors duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${brandBlue}20` }}>
                  <Star className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: brandBlue }} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Patient-Focused Care</h4>
                  <p className="text-xs sm:text-sm text-gray-600">Your comfort and satisfaction are our top priorities</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              variant="teal"
              className="w-full text-white text-sm sm:text-base lg:text-lg py-4 sm:py-5 lg:py-6 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              onClick={() => navigate('/#emergency-form')}
            >
              Request an Appointment Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetDentistSection;
