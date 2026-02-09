import { Zap, Eye, Smile, Shield, Microscope, Activity, CheckCircle, Cpu, Sparkles, Phone, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { Helmet } from "react-helmet";

const TechnologyPage = () => {
  const navigate = useNavigationWithLoading();
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Dental Technology in Ottawa | Advanced Care</title>
        <meta name="description" content="Our advanced dental technology in Ottawa ensures precise, comfortable, and efficient treatments for the best possible patient experience and results." />
      </Helmet>
      <Navigation />

      {/* Hero Section - Premium Design */}
      <section className="pt-28 pb-20 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, #1a3a4a 0%, #0d2833 100%)` }}>
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={new URL('../assets/about/intraoral-scanner.webp', import.meta.url).href}
            alt="Advanced Dental Technology"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-30" style={{ backgroundColor: brandBlue }}></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandOrange }}></div>

        <div className="relative z-10 container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge with glow */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-lg text-white mb-8 relative group" style={{ backgroundColor: brandOrange }}>
              <div className="absolute inset-0 rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity" style={{ backgroundColor: brandOrange }}></div>
              <Sparkles className="w-4 h-4 relative z-10" />
              <span className="text-sm font-bold tracking-wide uppercase relative z-10">Advanced Dental Care</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
              State-of-the-Art
              <br />
              <span style={{ color: brandOrange }}>
                Technology
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              We invest in the latest dental technology to ensure your treatment is safer, more predictable, and more comfortable.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white">Latest</div>
                <p className="text-xs text-gray-400">Equipment</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white">90%</div>
                <p className="text-xs text-gray-400">Less Radiation</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white flex items-center justify-center gap-1">3D <Cpu className="w-4 h-4" /></div>
                <p className="text-xs text-gray-400">Imaging</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave SVG */}
        <svg className="absolute bottom-0 left-0 w-full" style={{ height: '80px' }} viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 Q300,0 600,60 T1200,60 L1200,120 L0,120 Z" fill="white"></path>
        </svg>
      </section>

      {/* Why Technology Matters */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(180deg, white 0%, ${brandBlue}08 100%)` }}>
        <div className="container mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
              <Zap className="w-4 h-4" style={{ color: brandBlue }} />
              <span className="text-sm font-bold" style={{ color: brandBlue }}>WHY IT MATTERS</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">Why We Invest in Technology</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every tool and system in our practice serves a single purpose: to deliver the best possible care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Safety First", desc: "Advanced technology minimizes radiation exposure, reduces discomfort, and lowers the risk of complications.", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` },
              { icon: Eye, title: "Early Detection", desc: "High-resolution imaging helps us catch problems early—often before you experience any symptoms.", color: brandOrange, gradient: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` },
              { icon: Activity, title: "Better Outcomes", desc: "Precision tools and digital planning lead to more accurate treatments and longer-lasting results.", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }
            ].map((item, idx) => (
              <div key={idx} className="group relative">
                <div className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: item.color }}></div>
                <div className="relative backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all border border-white/50 hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 group-hover:rotate-3 transition-all shadow-md" style={{ background: item.gradient }}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  <div className="mt-4 h-1 w-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: item.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital X-Ray Section */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                  <Eye className="w-4 h-4" style={{ color: brandOrange }} />
                  <span className="text-sm font-bold" style={{ color: brandOrange }}>DIGITAL X-RAY</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Digital X-Ray Sensor</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Digital x-rays help us diagnose problems quickly and safely with significantly lower radiation exposure than traditional film.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { title: "Fast Detection", desc: "Detect cavities, bone loss, and infection early", color: brandBlue },
                  { title: "Lower Radiation", desc: "Reduced exposure while maintaining quality", color: brandOrange },
                  { title: "Instant Imaging", desc: "Real-time images displayed on screen", color: brandBlue },
                  { title: "Informed Decisions", desc: "Clear visualization for your treatment plan", color: brandOrange }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/x-ray0.webp', import.meta.url).href}
                  alt="Digital X-Ray"
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intraoral Scanner Section */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(135deg, ${brandOrange}08 0%, ${brandBlue}08 100%)` }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/intraoral-scanner.webp', import.meta.url).href}
                  alt="Intraoral Scanner"
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
                  <Microscope className="w-4 h-4" style={{ color: brandBlue }} />
                  <span className="text-sm font-bold" style={{ color: brandBlue }}>INTRAORAL SCANNER</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">TRIOS 5 Scanner</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Wireless intraoral scanners replace messy impression trays with a fast, comfortable digital scan, creating highly accurate 3D models in seconds.
                </p>
              </div>

              <div className="p-6 rounded-2xl border-l-4" style={{ backgroundColor: `${brandOrange}08`, borderColor: brandOrange }}>
                <h3 className="font-bold text-lg mb-4" style={{ color: brandOrange }}>Perfect For:</h3>
                <ul className="space-y-2">
                  {["Custom crowns and bridges", "Clear aligners", "Dental implant planning", "Orthodontic treatment"].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandOrange }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Zap, label: "Faster" },
                  { icon: Smile, label: "Comfortable" },
                  { icon: Eye, label: "Accurate" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-4 shadow-lg text-center group hover:shadow-xl transition-all">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${brandBlue}20` }}>
                      <item.icon className="w-5 h-5" style={{ color: brandBlue }} />
                    </div>
                    <p className="text-sm font-medium text-gray-700">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Laser Dentistry Section */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                  <Zap className="w-4 h-4" style={{ color: brandOrange }} />
                  <span className="text-sm font-bold" style={{ color: brandOrange }}>LASER DENTISTRY</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Precision Laser Treatment</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Laser dentistry allows us to perform soft tissue procedures with exceptional precision, less discomfort, and faster healing.
                </p>
              </div>

              <div className="p-6 rounded-2xl" style={{ background: `linear-gradient(135deg, ${brandBlue}10 0%, ${brandOrange}10 100%)` }}>
                <h4 className="font-bold text-lg mb-4" style={{ color: brandBlue }}>Applications:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {["Gum reshaping", "Periodontal treatment", "Tooth prep", "Tissue removal", "Whitening boost", "Pain-free care"].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: idx % 2 === 0 ? brandBlue : brandOrange }}></div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { icon: Shield, text: "Minimally invasive with reduced bleeding", color: brandBlue },
                  { icon: Activity, text: "Faster healing and recovery time", color: brandOrange },
                  { icon: Microscope, text: "Exceptional precision and control", color: brandBlue }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    <span className="text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/LaserDentistry.webp', import.meta.url).href}
                  alt="Laser Dentistry"
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Benefits Grid */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(180deg, ${brandBlue}08 0%, ${brandOrange}08 100%)` }}>
        <div className="container mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
              <Star className="w-4 h-4" style={{ color: brandOrange }} />
              <span className="text-sm font-bold" style={{ color: brandOrange }}>BENEFITS</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">Technology Benefits</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              How our advanced equipment improves your experience
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: Shield, label: "Safer", color: brandBlue },
              { icon: Zap, label: "Faster", color: brandOrange },
              { icon: Eye, label: "Precise", color: brandBlue },
              { icon: Smile, label: "Comfortable", color: brandOrange },
              { icon: Activity, label: "Healing", color: brandBlue },
              { icon: Microscope, label: "Accurate", color: brandOrange }
            ].map((item, idx) => (
              <div key={idx} className="group bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 text-white group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                  <item.icon className="w-6 h-6" />
                </div>
                <p className="font-bold text-gray-900">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-6 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, #1a7a8a 50%, ${brandOrange} 100%)` }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: 'white' }}></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandOrange }}></div>

        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Ready for Advanced Dental Care?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Experience firsthand how our technology creates a better, safer, and more comfortable experience
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              className="h-16 px-10 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transition-all"
              style={{ backgroundColor: brandOrange, color: 'white' }}
              onClick={() => navigate('/#emergency-form')}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <a
              href="tel:6132250225"
              className="h-16 px-10 rounded-xl font-bold text-lg bg-white shadow-2xl hover:scale-105 transition-all inline-flex items-center"
              style={{ color: brandBlue }}
            >
              <Phone className="w-5 h-5 mr-2" />
              613-225-0225
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TechnologyPage;
