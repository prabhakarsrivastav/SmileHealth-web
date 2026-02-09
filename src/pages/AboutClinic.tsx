import { CheckCircle, Users, Zap, Award, Heart, Target, Star, Sparkles, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { Helmet } from "react-helmet";

const AboutClinic = () => {
  const navigate = useNavigationWithLoading();
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>About Smile Health Dental Clinic | Patient-Focused Care</title>
        <meta name="description" content="Smile Health is a patient-focused dental clinic in Ottawa built on trust, comfort, and quality care, offering modern dentistry in a welcoming environment." />
      </Helmet>
      <Navigation />

      {/* Hero Section - Premium Design */}
      <section className="pt-24 pb-16 px-6 relative overflow-hidden" style={{ background: `linear-gradient(180deg, white 0%, rgba(43, 104, 108, 0.05) 30%, rgba(205, 146, 115, 0.08) 70%, white 100%)` }}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating geometric shapes */}
          <div className="absolute top-20 right-20 w-72 h-72 rounded-full blur-3xl opacity-15 animate-pulse" style={{ backgroundColor: brandBlue }}></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full blur-3xl opacity-12 animate-pulse" style={{ backgroundColor: brandOrange, animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full blur-2xl opacity-10 animate-bounce" style={{ backgroundColor: '#96BBBE', animationDelay: '2s', animationDuration: '4s' }}></div>
          {/* Decorative lines */}
          <div className="absolute top-40 left-10 w-40 h-0.5 rotate-45 opacity-20" style={{ backgroundColor: brandBlue }}></div>
          <div className="absolute bottom-40 right-20 w-32 h-0.5 -rotate-12 opacity-20" style={{ backgroundColor: brandOrange }}></div>
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(to right, #2B686C 1px, transparent 1px), linear-gradient(to bottom, #2B686C 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              {/* Premium Badge with glow */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-lg text-white relative group" style={{ backgroundColor: brandOrange }}>
                <div className="absolute inset-0 rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity" style={{ backgroundColor: brandOrange }}></div>
                <Sparkles className="w-4 h-4 relative z-10" />
                <span className="text-sm font-bold tracking-wide uppercase relative z-10">Trusted Since 2008</span>
              </div>

              {/* Main Title */}
              <div className="space-y-3">
                <h1 className="text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1]">
                  <span style={{ color: brandBlue }}>
                    Smile Health
                  </span>
                  <br />
                  <span className="text-gray-800">Dental Clinic</span>
                </h1>
                <div className="flex gap-2">
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: brandBlue }}></div>
                  <div className="h-1 w-20 rounded-full" style={{ backgroundColor: brandOrange }}></div>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Welcome to Ottawa's premier dental care destination. We combine cutting-edge technology with compassionate care, led by Dr. Avneet Dhaliwal.
              </p>

              {/* Premium Stats Cards */}
              <div className="grid grid-cols-3 gap-3 pt-4">
                <div className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity blur-xl" style={{ backgroundColor: brandBlue }}></div>
                  <div className="relative backdrop-blur-sm bg-white/80 rounded-2xl p-4 shadow-lg border border-white/50 group-hover:border-transparent group-hover:shadow-2xl transition-all">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-white shadow-md" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }}>
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="text-2xl lg:text-3xl font-black text-gray-900">15+</div>
                    <p className="text-xs text-gray-500 font-medium">Years Experience</p>
                  </div>
                </div>

                <div className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity blur-xl" style={{ backgroundColor: brandOrange }}></div>
                  <div className="relative backdrop-blur-sm bg-white/80 rounded-2xl p-4 shadow-lg border border-white/50 group-hover:border-transparent group-hover:shadow-2xl transition-all">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-white shadow-md" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` }}>
                      <Heart className="w-5 h-5" />
                    </div>
                    <div className="text-2xl lg:text-3xl font-black text-gray-900">5000+</div>
                    <p className="text-xs text-gray-500 font-medium">Happy Patients</p>
                  </div>
                </div>

                <div className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity blur-xl" style={{ backgroundColor: brandBlue }}></div>
                  <div className="relative backdrop-blur-sm bg-white/80 rounded-2xl p-4 shadow-lg border border-white/50 group-hover:border-transparent group-hover:shadow-2xl transition-all">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-white shadow-md" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }}>
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <div className="text-2xl lg:text-3xl font-black text-gray-900 flex items-center gap-1">4.9</div>
                    <p className="text-xs text-gray-500 font-medium">Google Rating</p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Button
                  className="px-6 py-5 rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                  style={{ backgroundColor: brandOrange }}
                  onClick={() => navigate('/#emergency-form')}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Appointment
                </Button>
                <Button
                  variant="outline"
                  className="px-6 py-5 rounded-xl font-bold border-2 hover:scale-105 transition-all bg-white"
                  style={{ borderColor: brandBlue, color: brandBlue }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#96BBBE';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.borderColor = '#96BBBE';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = brandBlue;
                    e.currentTarget.style.borderColor = brandBlue;
                  }}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  437-913-9288
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 rounded-[2rem] opacity-20" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
              <div className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-20" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                <img
                  src={new URL('../assets/dr-avneet-profile.webp', import.meta.url).href}
                  alt="Dr. Avneet Dhaliwal"
                  className="w-full h-[480px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

                {/* Bottom Info Card */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="backdrop-blur-xl bg-white/95 rounded-2xl p-4 shadow-2xl flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: brandBlue }}>
                      <Award className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">Award-Winning Care</h4>
                      <p className="text-sm text-gray-500">Trusted by Ottawa families since 2008</p>
                    </div>
                    <div className="ml-auto hidden sm:flex items-center gap-1 text-yellow-500">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-2 -right-2 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: brandOrange }}>
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">100%</p>
                    <p className="text-xs text-gray-500">Patient Focused</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-6 px-6 relative overflow-hidden" style={{ background: `linear-gradient(180deg, white 0%, ${brandBlue}08 100%)` }}>
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6" style={{ backgroundColor: `${brandBlue}15` }}>
              <Heart className="w-4 h-4" style={{ color: brandBlue }} />
              <span className="text-sm font-bold" style={{ color: brandBlue }}>OUR PHILOSOPHY</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Our Approach to Care</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every patient is unique. We provide personalized care tailored to your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Compassionate Care", desc: "We understand dental anxiety. Our team creates a welcoming, supportive environment where you feel heard.", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` },
              { icon: CheckCircle, title: "Transparent Process", desc: "We explain every procedure clearly and involve you in decision-making for your oral health.", color: brandOrange, gradient: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` },
              { icon: Target, title: "Personalized Solutions", desc: "Whether routine checkups or complex treatments, we customize care to support your health.", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }
            ].map((item, idx) => (
              <div key={idx} className="group relative">
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: item.color }}></div>
                <div className="relative backdrop-blur-sm bg-white/90 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300" style={{ background: item.gradient }}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{item.desc}</p>
                  {/* Bottom accent line */}
                  <div className="mt-6 h-1 w-12 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundColor: item.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Continuous Learning Section */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/doctor-tratment.webp', import.meta.url).href}
                  alt="Advanced Dental Treatment"
                  className="w-full h-[450px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                  <Zap className="w-4 h-4" style={{ color: brandOrange }} />
                  <span className="text-sm font-bold" style={{ color: brandOrange }}>EXCELLENCE</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Continuous Learning</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  We stay connected to the latest advancements through continuing education and professional networks.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Preventative care and patient education",
                  "Advanced dental implant technology",
                  "Modern cosmetic dentistry solutions",
                  "State-of-the-art diagnostic equipment"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform" style={{ backgroundColor: `${brandBlue}20` }}>
                      <CheckCircle className="w-5 h-5" style={{ color: brandBlue }} />
                    </div>
                    <span className="text-gray-700 font-medium text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(135deg, ${brandOrange}08 0%, ${brandBlue}08 100%)` }}>
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6" style={{ backgroundColor: `${brandOrange}15` }}>
              <Star className="w-4 h-4" style={{ color: brandOrange }} />
              <span className="text-sm font-bold" style={{ color: brandOrange }}>WHY CHOOSE US</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">What Sets Us Apart</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Advanced Technology", desc: "Latest dental equipment for accurate diagnoses.", color: brandBlue },
              { icon: Award, title: "Expert Team", desc: "Highly trained professionals with ongoing education.", color: brandOrange },
              { icon: Users, title: "Patient-Focused", desc: "Your comfort is our top priority.", color: brandBlue },
              { icon: Heart, title: "Gentle Care", desc: "We specialize in anxiety-free dentistry.", color: brandOrange },
              { icon: CheckCircle, title: "Quality Results", desc: "Premium materials for lasting results.", color: brandBlue },
              { icon: Target, title: "Precise Treatment", desc: "Meticulous attention to detail.", color: brandOrange }
            ].map((item, idx) => (
              <div key={idx} className="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                  <item.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
                  <Users className="w-4 h-4" style={{ color: brandBlue }} />
                  <span className="text-sm font-bold" style={{ color: brandBlue }}>OUR TEAM</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Meet Dr. Avneet Dhaliwal</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Our dedicated team is led by Dr. Avneet Dhaliwal, a passionate dentist committed to exceptional patient care.
                </p>
              </div>

              <div className="p-6 rounded-2xl border-l-4" style={{ backgroundColor: `${brandBlue}08`, borderColor: brandBlue }}>
                <h3 className="font-bold text-xl mb-2" style={{ color: brandBlue }}>Dr. Avneet Dhaliwal</h3>
                <p className="text-gray-700 leading-relaxed">
                  With years of clinical experience and a patient-first philosophy, Dr. Dhaliwal leads our practice with expertise and warmth.
                </p>
              </div>

              <Button
                className="px-8 py-6 rounded-xl font-bold text-lg text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                style={{ backgroundColor: brandBlue }}
              >
                Learn More About Dr. Dhaliwal
              </Button>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/doctor-team.webp', import.meta.url).href}
                  alt="Professional Dental Team"
                  className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Care */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(135deg, ${brandBlue}08 0%, ${brandOrange}08 100%)` }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/doctor-image2.webp', import.meta.url).href}
                  alt="Personalized Dental Care"
                  className="w-full h-[450px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                  <Heart className="w-4 h-4" style={{ color: brandOrange }} />
                  <span className="text-sm font-bold" style={{ color: brandOrange }}>PERSONALIZED</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Care Tailored To You</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Every smile is unique. We take time to understand your goals and develop a customized treatment plan.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { title: "Routine Checkups", desc: "Regular preventative care to maintain your oral health", color: brandBlue },
                  { title: "Emergency Care", desc: "Fast, compassionate treatment when you need it most", color: brandOrange },
                  { title: "Cosmetic Treatments", desc: "Enhance your smile with cutting-edge solutions", color: brandBlue }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-5 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 group hover:-translate-x-1">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6" style={{ backgroundColor: `${brandBlue}15` }}>
              <Sparkles className="w-4 h-4" style={{ color: brandBlue }} />
              <span className="text-sm font-bold" style={{ color: brandBlue }}>FAQ</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "How can I whiten my teeth effectively?", a: "We offer professional teeth whitening treatments that are safe, effective, and provide long-lasting results." },
              { q: "What can I expect after a root canal?", a: "After a root canal, you may experience some sensitivity for a few days. We'll provide detailed aftercare instructions." },
              { q: "What happens during a dental emergency?", a: "We prioritize emergency cases. Contact us immediately, and we'll fit you in quickly to address pain." },
              { q: "Will my tooth hurt after getting a filling?", a: "Some sensitivity is normal but temporary. We use modern techniques to minimize discomfort." },
              { q: "Why is a mouthguard necessary?", a: "Mouthguards protect your teeth during sports and grinding at night. We create custom-fitted guards." },
              { q: "How often should I visit the dentist?", a: "We recommend visiting every 6 months for regular checkups and cleanings." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all border border-gray-100 group hover:bg-white">
                <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-start gap-4">
                  <span className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: brandBlue }}>
                    {idx + 1}
                  </span>
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed pl-12">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-6 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, #0d4563 100%)` }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandOrange }}></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: 'white' }}></div>

        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">Ready to Experience Our Care?</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Book an appointment today and discover why families in Ottawa trust Smile Health Dental
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              className="px-10 py-6 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transition-all"
              style={{ backgroundColor: brandOrange, color: 'white' }}
              onClick={() => navigate('/#emergency-form')}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <Button
              className="px-10 py-6 rounded-xl font-bold text-lg bg-white hover:bg-gray-100 shadow-2xl transition-all hover:scale-105"
              style={{ color: brandBlue }}
            >
              <Phone className="w-5 h-5 mr-2" />
              437-913-9288
            </Button>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AboutClinic;
