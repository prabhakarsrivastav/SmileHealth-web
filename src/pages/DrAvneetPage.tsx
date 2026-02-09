import { Award, Heart, BookOpen, Users, Target, Zap, GraduationCap, CheckCircle, Star, Phone, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { Helmet } from "react-helmet";

const DrAvneetPage = () => {
  const navigate = useNavigationWithLoading();
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Dr Avneet | Trusted Dentist in Ottawa | Dental Care</title>
        <meta name="description" content="Dr Avneet brings experience, precision, and compassion to dental care in Ottawa, helping patients achieve healthier smiles through personalized treatments." />
      </Helmet>
      <Navigation />

      {/* Hero Section - Premium Design */}
      <section className="pt-28 pb-16 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandOrange}20 0%, white 50%, ${brandBlue}10 100%)` }}>
        {/* Background Elements */}
        <div className="absolute top-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandOrange }}></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full blur-3xl opacity-15" style={{ backgroundColor: brandBlue }}></div>

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            {/* Content */}
            <div className="space-y-6">
              {/* Badge - Orange */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-lg text-white" style={{ backgroundColor: brandOrange }}>
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-bold tracking-wide uppercase">Meet Our Founder</span>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                  Dr. Avneet
                  <br />
                  <span style={{ color: brandOrange }}>
                    Dhaliwal
                  </span>
                </h1>
                <div className="flex gap-2">
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: brandBlue }}></div>
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: brandOrange }}></div>
                </div>
              </div>

              {/* Title */}
              <p className="text-xl font-semibold" style={{ color: brandBlue }}>
                Owner & Lead Dentist | DDS
              </p>

              {/* Description */}
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                A compassionate, skilled dentist dedicated to enhancing patients' overall well-being through excellent oral health care. With a Doctor of Dental Surgery (DDS) degree from the University of Toronto.
              </p>

              {/* Quick Stats - Alternating colors */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
                  <div className="text-2xl font-black" style={{ color: brandBlue }}>7+</div>
                  <p className="text-xs text-gray-500 font-medium">Years Experience</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
                  <div className="text-2xl font-black" style={{ color: brandOrange }}>5000+</div>
                  <p className="text-xs text-gray-500 font-medium">Happy Patients</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
                  <div className="text-2xl font-black flex items-center justify-center gap-1" style={{ color: brandBlue }}>
                    4.9 <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-gray-500 font-medium">Rating</p>
                </div>
              </div>

              {/* CTA Buttons - Blue primary since hero is orange-tinted */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  className="px-6 py-5 rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                  style={{ backgroundColor: brandBlue }}
                  onClick={() => navigate('/#emergency-form')}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Appointment
                </Button>
                <Button
                  variant="outline"
                  className="px-6 py-5 rounded-xl font-bold border-2 transition-all bg-white hover:scale-105"
                  style={{ borderColor: brandOrange, color: brandOrange }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#D4A68A';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.borderColor = '#D4A68A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = brandOrange;
                    e.currentTarget.style.borderColor = brandOrange;
                  }}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  613-225-0225
                </Button>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] opacity-25" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                <img
                  src={new URL('../assets/about/doctorimage.webp', import.meta.url).href}
                  alt="Dr. Avneet Dhaliwal"
                  className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                {/* Bottom Badge */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="backdrop-blur-xl bg-white/95 rounded-2xl p-4 shadow-xl flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: brandBlue }}>
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">University of Toronto</h4>
                      <p className="text-sm text-gray-500">Doctor of Dental Surgery (DDS)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(180deg, white 0%, ${brandBlue}08 100%)` }}>
        <div className="container mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
              <Award className="w-4 h-4" style={{ color: brandBlue }} />
              <span className="text-sm font-bold" style={{ color: brandBlue }}>CREDENTIALS</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">Professional Excellence</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Extensive education and continuous learning for optimal patient care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: GraduationCap, title: "DDS Degree", sub: "University of Toronto", year: "2017", color: brandBlue },
              { icon: Award, title: "Licensed Dentist", sub: "Ontario Dental Association", year: "Active Member", color: brandOrange },
              { icon: BookOpen, title: "Continuing Education", sub: "Advanced Certifications", year: "Cosmetic & Implant", color: brandBlue },
              { icon: Users, title: "Experience", sub: "7+ Years", year: "Patient Care Excellence", color: brandOrange }
            ].map((item, idx) => (
              <div key={idx} className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-1">{item.sub}</p>
                <p className="text-xs" style={{ color: item.color }}>{item.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/doctor-image2.webp', import.meta.url).href}
                  alt="Caring Patient Interaction"
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                  <Heart className="w-4 h-4" style={{ color: brandOrange }} />
                  <span className="text-sm font-bold" style={{ color: brandOrange }}>PHILOSOPHY</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Her Approach to Care</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Dr. Dhaliwal is especially attuned to patients who experience dental anxiety. She creates a calming, respectful environment where individuals feel supported.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Heart, title: "Compassionate Care", desc: "Understanding patient fears and creating a supportive environment", color: brandOrange },
                  { icon: Target, title: "Preventive Focus", desc: "Empowering patients with education for informed decisions", color: brandBlue },
                  { icon: CheckCircle, title: "Education & Empowerment", desc: "Prevention and education are key to long-term oral health", color: brandOrange }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Expertise */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(135deg, ${brandBlue}08 0%, ${brandOrange}08 100%)` }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
                  <Zap className="w-4 h-4" style={{ color: brandBlue }} />
                  <span className="text-sm font-bold" style={{ color: brandBlue }}>EXPERTISE</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Clinical Excellence</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  With a strong foundation in clinical expertise, Dr. Dhaliwal specializes in comprehensive dental care using the latest techniques.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "General & Family Dentistry", color: brandBlue },
                  { name: "Cosmetic Dentistry", color: brandOrange },
                  { name: "Dental Implants", color: brandBlue },
                  { name: "Root Canal Therapy", color: brandOrange },
                  { name: "Emergency Dentistry", color: brandBlue },
                  { name: "Restorative Care", color: brandOrange }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100 group hover:shadow-lg transition-all">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.color}20` }}>
                      <CheckCircle className="w-4 h-4" style={{ color: item.color }} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/doctor-tratment.webp', import.meta.url).href}
                  alt="Clinical Dentistry Expertise"
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dental Anxiety Section */}
      <section className="py-6 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={new URL('../assets/about/doctor-image3.webp', import.meta.url).href}
                  alt="Dental Anxiety Support"
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                  <Heart className="w-4 h-4" style={{ color: brandOrange }} />
                  <span className="text-sm font-bold" style={{ color: brandOrange }}>SPECIALTY</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">Dental Anxiety Specialist</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Dr. Dhaliwal understands that many patients feel anxious about dental visits. She has developed specialized techniques to help anxious patients feel comfortable.
                </p>
              </div>

              <div className="p-6 rounded-2xl border-l-4" style={{ backgroundColor: `${brandBlue}08`, borderColor: brandBlue }}>
                <h3 className="font-bold text-lg mb-4" style={{ color: brandBlue }}>What We Offer Anxious Patients:</h3>
                <ul className="space-y-3">
                  {[
                    "Sedation dentistry options for comfort",
                    "Clear communication and control during procedures",
                    "Gentle, patient-centered approach",
                    "Flexible scheduling to reduce wait anxiety"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust Section */}
      <section className="py-6 px-6" style={{ background: `linear-gradient(180deg, ${brandOrange}08 0%, ${brandBlue}08 100%)` }}>
        <div className="container mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
              <Star className="w-4 h-4" style={{ color: brandBlue }} />
              <span className="text-sm font-bold" style={{ color: brandBlue }}>WHY TRUST US</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">Why Patients Trust Dr. Dhaliwal</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A combination of clinical excellence and genuine compassion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Clinical Excellence", desc: "Advanced training and proven expertise in all aspects of modern dentistry.", color: brandBlue },
              { icon: Heart, title: "Patient-Centered Care", desc: "Personalized treatment plans that respect individual needs and concerns.", color: brandOrange },
              { icon: Zap, title: "Efficient Service", desc: "State-of-the-art technology ensures quality treatments completed comfortably.", color: brandBlue },
              { icon: BookOpen, title: "Education Focus", desc: "Empowers patients with knowledge about their oral health options.", color: brandOrange },
              { icon: Users, title: "Compassionate Listening", desc: "Takes time to understand each patient's concerns and goals.", color: brandBlue },
              { icon: Target, title: "Preventive Vision", desc: "Focused on long-term oral health outcomes and lasting relationships.", color: brandOrange }
            ].map((item, idx) => (
              <div key={idx} className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Blue gradient */}
      <section className="py-6 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, #1a7a8a 100%)` }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandOrange }}></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: 'white' }}></div>

        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Experience Dr. Dhaliwal's Care</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Book an appointment today and discover the difference that compassionate, expert dental care can make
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
              className="px-10 py-6 rounded-xl font-bold text-lg bg-white shadow-2xl hover:scale-105 transition-all"
              style={{ color: brandBlue }}
              asChild
            >
              <a href="tel:6132250225">
                <Phone className="w-5 h-5 mr-2" />
                613-225-0225
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DrAvneetPage;
