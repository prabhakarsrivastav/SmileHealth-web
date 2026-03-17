import aboutImage from "@/assets/about-doctor.webp";
import { Award, Heart, Shield, Star } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Award-Winning Care",
    description: "Recognized for excellence in dental services",
  },
  {
    icon: Heart,
    title: "Patient-Centered",
    description: "Your comfort and health are our top priorities",
  },
  {
    icon: Shield,
    title: "Safe & Sterile",
    description: "Highest standards of cleanliness and safety",
  },
  {
    icon: Star,
    title: "5-Star Experience",
    description: "Exceptional service from start to finish",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-10 sm:py-12 lg:py-14" style={{ background: 'linear-gradient(135deg, rgba(240, 249, 255, 0.8) 0%, rgba(255, 244, 230, 0.6) 100%)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 border-0 overflow-hidden relative">
            {/* Decorative gradient top */}
            <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundImage: 'linear-gradient(to right, #2B686C, #F38821)' }}></div>

            {/* Full-width header moved above grid */}
            <div className="mb-8 sm:mb-12 text-center">
              <p className="orange-minimalist font-bold tracking-widest uppercase mb-3 text-xs sm:text-sm">
                About Our Practice
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4 sm:mb-6">
                Where Expert Care Meets Personal Touch
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Left Image - Sized to prevent CLS */}
              <div className="order-2 lg:order-1">
                <div 
                  className="aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto lg:h-[450px] xl:h-[500px] rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 border-4 sm:border-8 relative bg-gray-100" 
                  style={{ borderColor: '#96BBBE' }}
                >
                  <img
                    src={aboutImage}
                    alt="Professional dentist providing quality care"
                    width={600}
                    height={450}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-transparent mix-blend-overlay"></div>
                </div>
              </div>

              {/* Right Content */}
              <div className="space-y-6 order-1 lg:order-2">
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Welcome to Smile Health Dental, where we've been transforming smiles and changing lives for over three decades. Our practice is built on a foundation of trust, expertise, and genuine care for every patient who walks through our doors.
                </p>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  We believe that exceptional dental care goes beyond technical skill—it's about creating a comfortable, welcoming environment where families feel at home. From routine cleanings to complex restorations, we treat every patient like family.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                  {features.map((feature, index) => (
                    <div key={index} className="group flex items-start gap-3 p-4 sm:p-5 bg-blue-50/50 rounded-2xl hover:bg-blue-50 hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#F38821', color: 'white' }}>
                        <feature.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{feature.title}</h3>
                        <p className="text-xs sm:text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
