import { Zap, Smile, Stethoscope } from "lucide-react";
import clinicReception from "@/assets/clinic-reception.webp";

const reasons = [
  {
    icon: Zap,
    title: "Same-Day Emergency Appointments",
    description: "We offer fast relief for urgent dental concerns with same-day emergency appointments whenever possible.",
  },
  {
    icon: Smile,
    title: "Gentle, stress-free visits for kids",
    description: "Our compassionate team knows how to keep children calm and comfortable. Parents trust us to make dental care easy and positive for their little ones.",
  },
  {
    icon: Stethoscope,
    title: "Designed for your comfort at every visit",
    description: "From state-of-the-art equipment to a calm, welcoming environment, our clinic is built to make your experience smooth, efficient, and stress-free.",
  },
];

const WhyChooseSection = () => {
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  return (
    <section className="py-10 sm:py-12 lg:py-14" style={{ background: 'linear-gradient(135deg, rgba(240, 249, 255, 0.5) 0%, rgba(255, 244, 230, 0.4) 100%)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 relative">
            <p className="orange-minimalist font-bold tracking-widest uppercase mb-3 text-xs sm:text-sm">
              Why Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              The Smile Health Dental Difference
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              We're not just another dental office. We're a dedicated team that truly cares about your oral health and overall wellbeing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 sm:mb-16">
            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-3 md:p-4 rounded-xl transition-all group hover:shadow-lg"
                  style={{ backgroundColor: 'rgba(205, 146, 115, 0.05)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(205, 146, 115, 0.1)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(205, 146, 115, 0.05)')}
                >
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all"
                    style={{ backgroundColor: 'rgba(205, 146, 115, 0.15)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = brandOrange }}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(205, 146, 115, 0.15)')}
                  >
                    <reason.icon className="w-5 h-5 md:w-6 md:h-6 transition-colors group-hover:text-white" style={{ color: brandOrange }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-lg mb-1">{reason.title}</h3>
                    <p className="text-sm md:text-base text-gray-600">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4" style={{ borderColor: brandBlue }}>
                <img
                  src={clinicReception}
                  alt="Designed for your comfort at every visit - modern clinic reception area"
                  width={600}
                  height={400}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 text-white p-6 rounded-2xl shadow-xl max-w-xs" style={{ backgroundImage: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }}>
                <div className="text-3xl md:text-4xl font-bold mb-1">98%</div>
                <p className="text-xs md:text-sm">Patient Satisfaction Rate</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 sm:mt-16">
            <div className="text-white p-6 sm:p-8 rounded-2xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105" style={{ backgroundImage: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }}>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">30+</div>
              <div className="text-sm sm:text-base">Years Serving the Community</div>
            </div>
            <div className="text-white p-6 sm:p-8 rounded-2xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105" style={{ backgroundImage: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` }}>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">15,000+</div>
              <div className="text-sm sm:text-base">Patients Treated</div>
            </div>
            <div className="text-white p-6 sm:p-8 rounded-2xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 sm:col-span-2 lg:col-span-1" style={{ backgroundImage: `linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)` }}>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">4.9★</div>
              <div className="text-sm sm:text-base">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
