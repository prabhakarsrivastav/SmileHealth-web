import { useState } from "react";
import { Star, Heart, Users, Briefcase, Award, Lightbulb, ArrowRight, TrendingUp, Target, BookOpen, Zap, User, Smile } from "lucide-react";
import heroImg from '@/assets/clinic-reception.webp';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import AnnouncementBar from "@/components/AnnouncementBar";
import jasmineImage from "@/assets/employ-testimorial.webp";
import { Helmet } from "react-helmet";

const EmployeeTestimonialsPage = () => {
  const lightBlue = '#2B686C';
  const brandOrange = '#F38821';
  const accentGreen = '#F38821';
  const deepBlue = '#1a4d5a';

  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const testimonials = [
    {
      id: 1,
      name: 'Jasmine',
      role: 'Receptionist',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80',
      quote: 'I had the pleasure of working at Smile Health Dental, and I can honestly say it was an amazing experience. The entire team is not only incredibly skilled and professional, but also genuinely kind and supportive.',
      fullQuote: 'I had the pleasure of working at Smile Health Dental, and I can honestly say it was an amazing experience. The entire team is not only incredibly skilled and professional, but also genuinely kind and supportive. It\'s a workplace filled with positivity, teamwork, and a true passion for patient care. As the receptionist, I loved getting to know our wonderful patients and being part of their dental journey. It always felt good to be part of a team that went above and beyond to make every visit as comfortable and welcoming as possible. I\'m so grateful for the time I spent there!',
      highlights: ['Supportive Team', 'Patient Care', 'Professional Environment'],
      rating: 5
    },
    {
      id: 2,
      name: 'Dr. Sarah Chen',
      role: 'Associate Dentist',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80',
      quote: 'Working here has been transformative. Dr. Avneet creates an environment where continuing education and professional growth are not just encouraged, they\'re celebrated.',
      fullQuote: 'Working here has been transformative. Dr. Avneet creates an environment where continuing education and professional growth are not just encouraged, they\'re celebrated. The clinic invests in the latest technology and training, which has made me a better clinician. What sets this place apart is the genuine care for both patients and staff.',
      highlights: ['Professional Development', 'Modern Technology', 'Mentorship'],
      rating: 5
    },
    {
      id: 3,
      name: 'Marcus',
      role: 'Dental Assistant',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80',
      quote: 'The culture here is unlike anything I\'ve experienced. Everyone genuinely cares about doing their best work and supporting each other. It makes coming to work every day a pleasure.',
      fullQuote: 'The culture here is unlike anything I\'ve experienced. Everyone genuinely cares about doing their best work and supporting each other. It makes coming to work every day a pleasure. I\'ve learned so much from this team, and I feel valued and respected every single day. The teamwork, the laughter, the commitment to excellence – it\'s all here.',
      highlights: ['Team Culture', 'Mutual Support', 'Continuous Learning'],
      rating: 5
    },
    {
      id: 4,
      name: 'Emma Rodriguez',
      role: 'Dental Hygienist',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80',
      quote: 'I love the balance here between clinical excellence and genuine human connection. We\'re not just treating teeth; we\'re caring for people.',
      fullQuote: 'I love the balance here between clinical excellence and genuine human connection. We\'re not just treating teeth; we\'re caring for people. The leadership trusts us, empowers us, and truly listens to our ideas. It\'s rare to find a workplace where you feel valued both professionally and personally.',
      highlights: ['Work-Life Balance', 'Clinical Excellence', 'Team Empowerment'],
      rating: 5
    }
  ];

  const cultureValues = [
    {
      icon: <Heart className="w-10 h-10" />,
      title: 'Compassionate Care',
      description: 'We care deeply about our patients and each other, creating a warm and welcoming environment.'
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Team Collaboration',
      description: 'Success comes from working together. We celebrate wins as a team and support each other through challenges.'
    },
    {
      icon: <BookOpen className="w-10 h-10" />,
      title: 'Continuous Learning',
      description: 'We invest in professional development and stay at the forefront of dental innovation and best practices.'
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Excellence',
      description: 'We\'re committed to delivering the highest quality care and maintaining the highest professional standards.'
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: 'Growth Mindset',
      description: 'We create opportunities for career advancement and personal growth for every team member.'
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Patient-Centered',
      description: 'Every decision we make is guided by what\'s best for our patients and their long-term health.'
    }
  ];

  const roles = [
    { title: 'Dentists', description: 'Join our clinical team and make an impact on patient care.' },
    { title: 'Dental Hygienists', description: 'Provide excellent preventive care in a supportive environment.' },
    { title: 'Dental Assistants', description: 'Be a vital part of our clinical operations and team.' },
    { title: 'Administrative Staff', description: 'Help us run a smooth, organized, and patient-friendly practice.' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Employee Testimonials | Smile Health Dental Careers</title>
        <meta name="description" content="See what our team says about working at Smile Health Dental in Ottawa. We foster a supportive, professional environment focused on growth and patient care." />
      </Helmet>
      <AnnouncementBar />
      <Navigation />

      {/* --- HERO: mirror of Insurance/Financing page style --- */}
      <section className="relative lg:py-48 overflow-hidden z-10">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Comfortable dental environment"
            className="w-full h-full object-cover grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-[#F38821]/85 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#F38821] via-[#F38821]/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-90">Our Team</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight">
              <span className="block text-white">Why Our Team Loves Working Here</span>
              <span className="block italic font-light text-white/95">Care. Culture. Community.</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-8">
              Our people are the heart of everything we do. Meet the amazing individuals who make Smile Health Dental such a great place to work, learn, and grow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                className="h-14 px-10 rounded-full text-white text-lg font-semibold shadow-xl"
                style={{ backgroundColor: '#2B686C' }}
              >
                Meet The Team
              </Button>
              <Button
                className="h-14 px-10 rounded-full text-lg font-semibold border-2 bg-white"
                style={{ borderColor: '#2B686C', color: '#2B686C' }}
              >
                Join Our Team <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-10 md:py-6 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-12">
              {/* Image */}
              <div className="w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-2xl mx-auto">
                  <img
                    src={jasmineImage}
                    alt={testimonials[0].name}
                    className="w-full h-96 object-cover"
                  />
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{ backgroundColor: `${lightBlue}80` }}
                  ></div>
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: lightBlue }}>Featured Story</p>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                  {testimonials[0].name}'s Story
                </h2>
                <div className="bg-gradient-to-br from-[#2B686C]/10 to-[#96BBBE]/10 rounded-3xl p-8 mb-8 border-2 border-[#2B686C]/20 text-lg text-slate-700 leading-relaxed font-light italic max-w-4xl mx-auto">
                  "{testimonials[0].fullQuote}"
                </div>

                {/* Key Highlights Section */}
                <div className="mb-8">
                  <p className="text-sm font-bold text-slate-900 mb-6">Key Highlights</p>
                  <div className="flex flex-wrap justify-center gap-4 mb-6">
                    <span className="px-6 py-3 rounded-full text-sm font-semibold shadow-sm" style={{ backgroundColor: `${lightBlue}20`, color: lightBlue }}>
                      Supportive Team
                    </span>
                    <span className="px-6 py-3 rounded-full text-sm font-semibold shadow-sm" style={{ backgroundColor: `${lightBlue}20`, color: lightBlue }}>
                      Patient Care
                    </span>
                    <span className="px-6 py-3 rounded-full text-sm font-semibold shadow-sm" style={{ backgroundColor: `${lightBlue}20`, color: lightBlue }}>
                      Professional Environment
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex gap-2">
                      {[...Array(testimonials[0].rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 fill-current" style={{ color: '#D4A68A' }} />
                      ))}
                    </div>
                    <span className="text-slate-700 font-semibold text-lg">Highly Recommended</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Values */}
      <section className="py-10 md:py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: lightBlue }}>Our Culture</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                What Makes Us Different
              </h2>
              <p className="text-lg text-slate-600 font-light max-w-2xl mx-auto">
                We've built a culture centered on compassion, excellence, and genuine human connection.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {cultureValues.map((value, index) => {
                const iconColor = index % 2 === 0 ? lightBlue : brandOrange;
                const gradient = index % 2 === 0 ? `linear-gradient(135deg, ${lightBlue} 0%, #96BBBE 100%)` : `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)`;
                return (
                  <div
                    key={index}
                    className="relative"
                  >
                    <div className="relative bg-white rounded-3xl p-10 border-2 border-[#2B686C]/10 shadow-lg">
                      <div className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center shadow-md text-white" style={{ background: gradient }}>
                        {value.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                      <p className="text-slate-600 font-light leading-relaxed">{value.description}</p>
                      <div className="mt-4 h-1 w-12 rounded-full" style={{ backgroundColor: iconColor }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section className="py-10 md:py-6 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: lightBlue }}>Testimonials</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                Hear From Our Team
              </h2>
              <p className="text-lg text-slate-600 font-light max-w-2xl mx-auto">
                Real stories from the amazing people who make Smile Health Dental special.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-gradient-to-br from-white via-[#96BBBE]/10 to-white rounded-3xl overflow-hidden border-2 border-[#2B686C]/20 shadow-lg"
                >
                  {/* Image */}
                  <div className="relative h-72 overflow-hidden bg-gradient-to-br from-[#2B686C]/20 to-[#96BBBE]/20">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{ background: `linear-gradient(135deg, ${lightBlue}, ${brandOrange})` }}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="p-10">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">{testimonial.name}</h3>
                        <p className="text-sm font-semibold" style={{ color: brandOrange }}>{testimonial.role}</p>
                      </div>
                      <div className="flex gap-1.5">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#D4A68A' }} />
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#2B686C]/10 to-transparent rounded-2xl p-4 mb-6 border border-[#2B686C]/20">
                      <p className="text-slate-700 font-light leading-relaxed line-clamp-4 italic">
                        "{testimonial.quote}"
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {testimonial.highlights.map((highlight, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: `${lightBlue}20`, color: lightBlue }}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => setSelectedRole(testimonial.id.toString())}
                        className="w-full py-3 px-4 rounded-2xl font-semibold text-white text-sm shadow-md"
                        style={{ backgroundColor: brandOrange }}
                      >
                        Read Full Story
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions
      <section className="py-10 md:py-6 bg-gradient-to-b from-white via-blue-50/20 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-4">Careers</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                Join Our Team
              </h2>
              <p className="text-lg text-slate-600 font-light max-w-2xl mx-auto">
                Are you passionate about dental care and looking for a supportive, professional workplace? We'd love to meet you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-6">
              {roles.map((role, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-[#96BBBE]/10 via-white to-[#2B686C]/5 rounded-3xl p-10 border-2 border-[#96BBBE]/30 hover:border-[#2B686C] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-slate-900">{role.title}</h3>
                    <ArrowRight className="w-6 h-6 text-[#2B686C] group-hover:translate-x-3 transition-all duration-300" />
                  </div>
                  <p className="text-slate-700 font-light leading-relaxed">{role.description}</p>
                </div>
              ))}
            </div>

            CTA Box
            <div className="bg-gradient-to-r from-[#96BBBE]/15 via-[#2B686C]/10 to-[#96BBBE]/15 rounded-3xl p-16 border-2 border-[#96BBBE]/40 text-center shadow-xl">
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Ready to Make an Impact?</h3>
              <p className="text-lg text-slate-700 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
                If you're interested in joining our team or want to learn more about career opportunities, we'd love to hear from you.
              </p>
              <a
                href="mailto:careers@smilehealth.ca"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-semibold text-white transition-all duration-300 hover:shadow-2xl hover:scale-105 shadow-lg"
                style={{backgroundColor: lightBlue}}
              >
                <Briefcase className="w-6 h-6" />
                Explore Opportunities
              </a>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* Team Benefits
      <section className="py-10 md:py-6 bg-gradient-to-b from-[#96BBBE]/5 via-white to-[#96BBBE]/10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider mb-4" style={{color: '#2B686C'}}>Benefits</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                We Invest in Our Team
              </h2>
              <p className="text-lg text-slate-600 font-light max-w-2xl mx-auto">
                Beyond competitive compensation, we offer comprehensive benefits and professional development opportunities.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: '💰', title: 'Competitive Compensation', desc: 'Industry-leading salaries and benefits package.' },
                { icon: '📚', title: 'Professional Development', desc: 'Ongoing training, courses, and conference attendance.' },
                { icon: '🏥', title: 'Health Benefits', desc: 'Comprehensive medical, dental, and vision coverage.' },
                { icon: '📅', title: 'Flexible Scheduling', desc: 'Work-life balance with flexible scheduling options.' },
                { icon: '🤝', title: 'Team Culture', desc: 'Supportive, inclusive, and collaborative environment.' },
                { icon: '⭐', title: 'Career Growth', desc: 'Clear advancement paths and mentorship opportunities.' }
              ].map((benefit, index) => (
                <div key={index} className="group flex gap-6 bg-gradient-to-br from-white to-blue-50/30 p-10 rounded-2xl border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 shadow-md">
                  <span className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform">{benefit.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{benefit.title}</h3>
                    <p className="text-slate-600 font-light leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      */}

      {/* Final CTA */}
      <section className="py-8 md:py-6 relative overflow-hidden" style={{ backgroundColor: '#2B686C' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: lightBlue }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white">
              Be Part of Something Special
            </h2>
            <p className="text-xl text-white/80 font-light">
              Join a team that truly cares about making a difference in our patients' lives and in each other's professional journeys.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* <a
                href="mailto:careers@smilehealth.ca"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg"
                style={{backgroundColor: lightBlue}}
              >
                <Users className="w-5 h-5" />
                Get in Touch
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
                style={{backgroundColor: `${lightBlue}20`, color: lightBlue, border: `2px solid ${lightBlue}`}}
              >
                Learn More
              </a> */}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EmployeeTestimonialsPage;
