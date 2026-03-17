import { useState } from "react";
import { CheckCircle2, AlertCircle, HelpCircle, ArrowRight, ExternalLink, Phone, Mail, Calendar } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import AnnouncementBar from "@/components/AnnouncementBar";
import heroImg from '@/assets/service3/Gemini_Generated_Image_cla59acla59acla5.webp';
import { Helmet } from "react-helmet";

const CDCPPage = () => {
  const navigate = useNavigationWithLoading();
  const lightBlue = '#2B686C';
  const brandOrange = '#F38821';
  const accentGreen = '#F38821';
  const deepBlue = '#2B686C';

  const [expandedSection, setExpandedSection] = useState<number | null>(null);

  const qualificationCriteria = [
    'You do not have access to dental insurance through employment, pension, or private coverage',
    'You are a Canadian resident',
    'You have filed your 2023 tax return',
    'Your adjusted family net income is under $90,000/year'
  ];

  const eligibilityTimeline = [
    { period: 'May 2024', group: 'Seniors 70+' },
    { period: 'June 2024', group: 'Ages 65–69' },
    { period: 'July 2024', group: 'Adults with disability tax credit, children under 18' },
    { period: '2025', group: 'Remaining eligible individuals' }
  ];

  const coveredServices = [
    'Exams',
    'X-rays',
    'Cleanings (scaling)',
    'Fluoride',
    'Fillings and extractions',
    'Sealants',
    'Root canals (some)',
    'Dentures (partial coverage)',
    'Minor oral surgery'
  ];

  const sections = [
    {
      number: 1,
      title: 'What is the CDCP?',
      content: 'The Canadian Dental Care Plan (CDCP) is a federal program offering dental coverage for Canadians who don\'t have access to private dental insurance and meet specific income criteria. It\'s not a free dental program, but it does help reduce the cost of care.',
      highlight: 'You apply online through the government portal—not through our clinic.'
    },
    {
      number: 2,
      title: 'Who Qualifies?',
      content: 'Check if you meet the eligibility requirements below. You may qualify if you meet all four criteria.',
      subContent: true
    },
    {
      number: 3,
      title: 'What\'s Covered?',
      content: 'The CDCP helps cover the cost of a comprehensive range of dental services. Please note that some services may still require preauthorization.',
      subContent: true
    },
    {
      number: 4,
      title: 'What It Means for You',
      content: 'At Smile Health Dental, we accept patients with CDCP coverage. However, the CDCP is not always 100% free. Each case is different, and some services may require you to pay a small balance.',
      subContent: true
    },
    {
      number: 5,
      title: 'How to Prepare for Your Visit',
      content: 'Follow these steps to ensure a smooth visit to our clinic.',
      subContent: true
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>CDCP Dental Coverage in Ottawa | Smile Health</title>
        <meta name="description" content="Smile Health Dental in Ottawa welcomes patients with Canadian Dental Care Plan (CDCP) coverage. Learn about eligibility and book your visit today." />
      </Helmet>
      <AnnouncementBar />
      <Navigation />

      {/* --- HERO: mirror of Insurance/Financing page style --- */}
      <section className="relative pt-32 pb-16 lg:py-48 overflow-hidden z-10">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Comfortable dental environment"
            className="w-full h-full object-cover grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-[#2B686C]/85 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B686C] via-[#2B686C]/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-90">Federal Dental Program</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight">
              <span className="block text-white">Canadian Dental Care Plan</span>
              <span className="block italic font-light text-white/95">Coverage & Eligibility</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-8">
              We accept patients covered under the CDCP. Get information about eligibility, coverage, and what to expect at Smile Health Dental.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://www.canada.ca/dental"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full font-semibold text-white transition-all duration-300 hover:opacity-90"
                style={{ backgroundColor: '#F38821' }}
              >
                Apply for CDCP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Renewal Alert */}
      <section className="py-6 bg-white border-b-2" style={{ borderColor: '#2B686C', backgroundColor: '#f0fafb' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex gap-4 items-start bg-white rounded-2xl p-6 md:p-8 border-2 shadow-lg hover:shadow-xl transition-shadow" style={{ borderColor: '#E0F5F7' }}>
              <AlertCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#F38821' }} />
              <div>
                <p className="text-sm md:text-base text-slate-700">
                  <span className="font-semibold text-slate-900">CDCP Renewal:</span> If you enrolled in the CDCP prior to May 1st, 2025, and have a client number, you can renew your coverage using your My Service Canada Account.{' '}
                  <a
                    href="https://www.canada.ca/dental"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline hover:opacity-80 transition-opacity"
                    style={{ color: '#2B686C' }}
                  >
                    Renew your coverage →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-10 md:py-6 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* Section 1: What is CDCP */}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px]">
                  <img
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop&q=80"
                    alt="Happy family at dental clinic"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                      <p className="text-sm font-semibold text-slate-900">Federal Dental Program</p>
                      <p className="text-xs text-slate-600 mt-1">Accessible dental care for eligible Canadians</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 font-serif font-bold text-2xl text-white shadow-lg relative"
                    style={{ background: 'linear-gradient(135deg, #F38821 0%, #D4A68A 100%)' }}
                  >
                    <div className="absolute inset-0 rounded-full blur-md opacity-30" style={{ backgroundColor: '#F38821' }}></div>
                    <span className="relative z-10">1</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                    What is the CDCP?
                  </h2>
                </div>
                <div className="space-y-6">
                  <p className="text-lg text-slate-700 leading-relaxed font-light">
                    The Canadian Dental Care Plan (CDCP) is a federal program offering dental coverage for Canadians who don't have access to private dental insurance and meet specific income criteria.
                  </p>
                  <p className="text-lg text-slate-700 leading-relaxed font-light">
                    It's not a free dental program, but it does help reduce the cost of care by covering a significant portion of eligible dental services.
                  </p>
                  <div className="bg-gradient-to-r from-[#F38821]/10 to-[#D4A68A]/10 rounded-2xl p-6 border-l-4 border-r-2 shadow-md" style={{ borderColor: brandOrange }}>
                    <p className="text-slate-800 font-semibold flex items-start gap-3">
                      <span className="text-2xl mt-1">💡</span>
                      <span>You apply online through the government portal—not through our clinic.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Who Qualifies */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl" style={{ backgroundColor: '#f0fafb' }}>
              <div className="text-center mb-8">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 font-serif font-bold text-3xl text-white shadow-lg relative"
                  style={{ background: 'linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)' }}
                >
                  <div className="absolute inset-0 rounded-full blur-md opacity-30" style={{ backgroundColor: '#2B686C' }}></div>
                  <span className="relative z-10">2</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
                  Who Qualifies?
                </h2>
                <p className="text-lg text-slate-700 font-light max-w-2xl mx-auto">
                  You may be eligible if you meet all of the following criteria:
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-8">
                {qualificationCriteria.map((criterion, index) => (
                  <div key={index} className="flex gap-4 bg-white p-6 rounded-2xl border-2 hover:border-opacity-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: '#E0F5F7' }}>
                    <CheckCircle2 className="w-7 h-7 flex-shrink-0 mt-0.5" style={{ color: '#F38821' }} />
                    <p className="text-slate-700 font-light leading-relaxed">{criterion}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-8 border-2 shadow-lg" style={{ borderColor: '#E0F5F7' }}>
                <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Eligibility Timeline</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {eligibilityTimeline.map((item, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ backgroundColor: '#f0fafb', borderColor: '#E0F5F7' }}>
                      <div className="mb-4">
                        <div
                          className="inline-block px-5 py-2 rounded-full font-bold text-white text-sm shadow-md"
                          style={{ backgroundColor: '#2B686C' }}
                        >
                          {item.period}
                        </div>
                      </div>
                      <p className="text-slate-700 font-medium text-lg">{item.group}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 3: What's Covered */}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="order-1">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px]">
                  <img
                    src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&h=600&fit=crop&q=80"
                    alt="Dental treatment services"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                      <p className="text-sm font-semibold text-slate-900">Comprehensive Coverage</p>
                      <p className="text-xs text-slate-600 mt-1">Wide range of dental services included</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 font-serif font-bold text-2xl text-white shadow-lg relative"
                    style={{ background: 'linear-gradient(135deg, #F38821 0%, #D4A68A 100%)' }}
                  >
                    <div className="absolute inset-0 rounded-full blur-md opacity-30" style={{ backgroundColor: '#F38821' }}></div>
                    <span className="relative z-10">3</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                    What's Covered?
                  </h2>
                </div>
                <p className="text-lg text-slate-700 font-light mb-8 leading-relaxed">
                  The CDCP helps cover the cost of a comprehensive range of dental services. Please note that some services may still require preauthorization.
                </p>
                <div className="grid gap-3">
                  {coveredServices.map((service, index) => (
                    <div key={index} className="flex gap-3 p-4 rounded-xl border-2 hover:border-opacity-100 hover:shadow-lg transition-all duration-300" style={{ backgroundColor: '#f0fafb', borderColor: '#E0F5F7' }}>
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#F38821' }} />
                      <p className="text-slate-800 font-medium text-base">{service}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 4: What It Means for You */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl" style={{ backgroundColor: '#f0fafb' }}>
              <div className="text-center mb-8">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 font-serif font-bold text-3xl text-white shadow-lg relative"
                  style={{ background: 'linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)' }}
                >
                  <div className="absolute inset-0 rounded-full blur-md opacity-30" style={{ backgroundColor: '#2B686C' }}></div>
                  <span className="relative z-10">4</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
                  What It Means for You
                </h2>
                <p className="text-lg text-slate-700 font-light max-w-2xl mx-auto">
                  At Smile Health Dental, we accept patients with CDCP coverage. However, it's important to understand how coverage works.
                </p>
              </div>

              <div className="space-y-8 max-w-4xl mx-auto">
                {/* Example */}
                <div className="bg-white rounded-2xl border-2 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300" style={{ borderColor: '#E0F5F7' }}>
                  <div className="px-8 py-5 border-b-2" style={{ backgroundColor: '#E0F5F7', borderColor: '#2B686C' }}>
                    <h3 className="font-bold text-slate-900 text-xl">Example: Two Units of Cleaning</h3>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex items-center justify-between pb-6 border-b-2 border-slate-200">
                      <span className="text-slate-700 text-lg font-medium">Regular fee (ODA guide):</span>
                      <span className="font-bold text-slate-900 text-xl">$140.00</span>
                    </div>
                    <div className="flex items-center justify-between pb-6 border-b-2 border-slate-200">
                      <span className="text-slate-700 text-lg font-medium">CDCP coverage:</span>
                      <span className="font-bold text-slate-900 text-xl">$134.00</span>
                    </div>
                    <div className="flex items-center justify-between bg-white px-6 py-5 rounded-2xl border-2 shadow-md" style={{ backgroundColor: '#f0fafb', borderColor: '#2B686C' }}>
                      <span className="text-slate-900 font-bold text-lg">Patient pays:</span>
                      <span className="font-bold text-2xl" style={{ color: '#F38821' }}>$6.00</span>
                    </div>
                  </div>
                </div>

                {/* Important Notes */}
                <div className="bg-white rounded-2xl border-2 p-8 shadow-xl hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#f0fafb', borderColor: '#2B686C' }}>
                  <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-3 text-xl">
                    <AlertCircle className="w-7 h-7" style={{ color: '#F38821' }} />
                    Important to Know
                  </h3>
                  <ul className="space-y-5">
                    <li className="flex gap-4 bg-white p-4 rounded-xl">
                      <span className="font-bold text-2xl mt-1" style={{ color: '#F38821' }}>•</span>
                      <span className="text-slate-700 font-light text-lg leading-relaxed">Each case is different. Even if your CDCP coverage says "100%," you may still owe a small balance depending on the treatment.</span>
                    </li>
                    <li className="flex gap-4 bg-white/80 p-4 rounded-xl">
                      <span className="font-bold text-2xl mt-1" style={{ color: brandOrange }}>•</span>
                      <span className="text-slate-700 font-light text-lg leading-relaxed">Some clinics may bill at standard rates, which can result in out-of-pocket costs.</span>
                    </li>
                    <li className="flex gap-4 bg-white/80 p-4 rounded-xl">
                      <span className="font-bold text-2xl mt-1" style={{ color: brandOrange }}>•</span>
                      <span className="text-slate-700 font-light text-lg leading-relaxed">We'll always explain any estimated out-of-pocket cost before treatment begins.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 5: How to Prepare */}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px]">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop&q=80"
                    alt="Patient consultation at dental clinic"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                      <p className="text-sm font-semibold text-slate-900">Smooth Visit Process</p>
                      <p className="text-xs text-slate-600 mt-1">We're here to guide you every step</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 font-serif font-bold text-2xl text-white shadow-lg relative"
                    style={{ background: 'linear-gradient(135deg, #F38821 0%, #D4A68A 100%)' }}
                  >
                    <div className="absolute inset-0 rounded-full blur-md opacity-30" style={{ backgroundColor: '#F38821' }}></div>
                    <span className="relative z-10">5</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                    How to Prepare
                  </h2>
                </div>
                <p className="text-lg text-slate-700 font-light mb-8 leading-relaxed">
                  Follow these steps to ensure a smooth and informed visit to our clinic:
                </p>
                <div className="space-y-6">
                  {[
                    { step: 1, title: 'Apply for CDCP', desc: 'Visit canada.ca/dental to apply through the government website' },
                    { step: 2, title: 'Bring Your Documents', desc: 'Bring your approval letter or coverage details to your appointment' },
                    { step: 3, title: 'Ask About Pre-Authorization', desc: 'Ask us about pre-authorization if you\'re unsure about your coverage' },
                    { step: 4, title: 'Get Cost Clarity', desc: 'We\'ll explain any estimated out-of-pocket cost before treatment' }
                  ].map((item, index) => (
                    <div key={index} className="flex gap-5 bg-white p-6 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ borderColor: '#E0F5F7' }}>
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white text-xl shadow-md"
                        style={{ background: 'linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)' }}
                      >
                        {item.step}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-2 text-lg">{item.title}</h3>
                        <p className="text-slate-600 font-light leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-10 md:py-6 bg-white" style={{ backgroundColor: '#f0fafb' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6">
              <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: '#2B686C' }}>Support</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                Have Questions?
              </h2>
              <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
                We're here to help you understand your CDCP coverage and navigate your dental care options.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Phone Card */}
              <a
                href="tel:6132250225"
                className="bg-white rounded-3xl p-10 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group shadow-xl"
                style={{ borderColor: '#E0F5F7' }}
              >
                <div className="flex items-start gap-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg"
                    style={{ backgroundColor: 'rgba(43, 104, 108, 0.2)' }}
                  >
                    <Phone className="w-8 h-8" style={{ color: '#2B686C' }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-3 text-xl">Call Us</h3>
                    <p className="text-slate-600 font-light mb-5 leading-relaxed">Speak with our team about your CDCP coverage</p>
                    <p className="font-bold text-xl" style={{ color: '#2B686C' }}>613-225-0225</p>
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:smilehealthdental@gmail.com"
                className="bg-white rounded-3xl p-10 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group shadow-xl"
                style={{ borderColor: '#E0F5F7' }}
              >
                <div className="flex items-start gap-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg"
                    style={{ backgroundColor: 'rgba(43, 104, 108, 0.2)' }}
                  >
                    <Mail className="w-8 h-8" style={{ color: '#2B686C' }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-3 text-xl">Email Us</h3>
                    <p className="text-slate-600 font-light mb-5 leading-relaxed">Send us your questions anytime</p>
                    <p className="font-bold text-xl" style={{ color: '#2B686C' }}>smilehealthdental@gmail.com</p>
                  </div>
                </div>
              </a>
            </div>

            {/* Government Resources */}
            <div className="bg-white rounded-3xl p-10 md:p-12 border-2 shadow-xl hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#f0fafb', borderColor: '#2B686C' }}>
              <div className="flex gap-5 items-start mb-6">
                <HelpCircle className="w-8 h-8 flex-shrink-0 mt-1" style={{ color: '#2B686C' }} />
                <h3 className="text-2xl font-bold text-slate-900">Government Resources</h3>
              </div>
              <p className="text-lg text-slate-700 mb-6 font-light leading-relaxed">
                For more information about the CDCP program, including application details and eligibility confirmation:
              </p>
              <a
                href="https://www.canada.ca/dental"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white transition-all duration-300 hover:shadow-xl hover:scale-105 shadow-lg"
                style={{ backgroundColor: '#2B686C' }}
              >
                Visit canada.ca/dental
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 md:py-6 relative overflow-hidden" style={{ backgroundColor: '#2B686C' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: '#F38821' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white">
              Ready to Book Your Appointment?
            </h2>
            <p className="text-xl text-white/80 font-light">
              We accept CDCP coverage and are ready to help you get the dental care you need.
            </p>
            <button
              onClick={() => navigate('/#emergency-form')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: '#F38821' }}
            >
              <Calendar className="w-5 h-5" />
              Request an Appointment
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CDCPPage;
