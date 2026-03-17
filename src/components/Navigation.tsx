import { Button } from "@/components/ui/button";
import { Menu, Phone, X, ChevronDown, Info, Stethoscope, FileText, MapPin, Linkedin } from "lucide-react";
import { useState, useEffect, useRef, forwardRef } from "react";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { BACKEND_URL } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@/assets/logo.webp";
import { debug } from "@/lib/debug";

const Navigation = () => {
  debug.log('Navigation', 'Component rendering');
  const navigate = useNavigationWithLoading();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [patientResourcesOpen, setPatientResourcesOpen] = useState(false);
  const [testimonialsOpen, setTestimonialsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobilePatientOpen, setMobilePatientOpen] = useState(false);
  const [mobileTestimonialsOpen, setMobileTestimonialsOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState<{ [key: string]: boolean }>({});
  const [dynamicServices, setDynamicServices] = useState([]);
  const [serviceCategories, setServiceCategories] = useState([]);
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  // Soothing color palette for categories
  const soothingColors = [
    '#F38821',   // Main Orange
    '#2B686C',   // Teal
    '#C98860',   // Warm Orange
  ];
  const getSoothingCategoryColor = (index: number) => soothingColors[index % soothingColors.length];

  // Refs for smooth hover behavior
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const patientResourcesRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  // Timeout refs for dropdown hover
  const aboutTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const patientResourcesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const testimonialsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      // Clear timeouts on unmount
      if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
      if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
      if (patientResourcesTimeoutRef.current) clearTimeout(patientResourcesTimeoutRef.current);
      if (testimonialsTimeoutRef.current) clearTimeout(testimonialsTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const [staticRes, customRes] = await Promise.all([
          fetch(`${BACKEND_URL}/api/static-services`),
          fetch(`${BACKEND_URL}/api/service-pages/public`)
        ]);
        const staticData = await staticRes.json();
        const customData = await customRes.json();

        const allServices = [
          ...(staticData.success ? staticData.data : []),
          ...(customData.success ? customData.data || [] : [])
        ];

        setDynamicServices(allServices);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      }
    };
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/service-categories`);
        const data = await response.json();
        if (data.success) {
          setServiceCategories(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchServices();
    fetchCategories();
  }, []);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <button
      onClick={() => navigate(href)}
      className="relative px-4 py-2 font-semibold text-gray-700 transition-all duration-300 rounded-lg group hover:text-white text-left"
      onMouseEnter={(e) => {
        e.currentTarget.style.color = brandBlue;
        e.currentTarget.style.backgroundColor = 'rgba(39, 168, 224, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'rgb(55, 65, 81)';
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {children}
      <span
        className="absolute bottom-0 left-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full group-hover:left-0"
        style={{ backgroundColor: brandBlue }}
      ></span>
    </button>
  );

  const DropdownNavLink = forwardRef<HTMLButtonElement, { href: string; label: string }>(
    ({ href, label }, ref) => (
      <button
        ref={ref}
        onClick={() => navigate(href)}
        className="w-full px-3 py-2 rounded-lg transition-all duration-200 text-sm text-left"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = brandBlue;
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = 'rgb(75, 85, 99)';
        }}
      >
        {label}
      </button>
    )
  );

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/95 backdrop-blur-lg shadow-xl border-b'
        : 'bg-white/90 backdrop-blur-md shadow-lg'
        }`}
        style={{ borderColor: scrolled ? 'rgba(39, 168, 224, 0.2)' : 'transparent' }}
      >
        {/* CDCP Announcement Strip */}
        <div className="w-full bg-[#2B686C] text-white py-1.5 px-4 text-center text-[10px] sm:text-xs md:text-sm font-medium tracking-wide">
          We Accept Canadian Dental Care Plan (CDCP)
        </div>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={() => navigate('/')} className="flex items-center space-x-3 group hover:opacity-90 transition-opacity">
              <div className="relative">
                <img
                  src={logo}
                  alt="Smile Health Dental"
                  width={86}
                  height={64}
                  className="h-16 w-auto transition-transform duration-300 group-hover:scale-105"
                  loading="eager"
                />
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                  style={{ backgroundImage: `linear-gradient(135deg, rgba(39, 168, 224, 0.2) 0%, rgba(243, 136, 33, 0.1) 100%)` }}
                ></div>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <NavLink href="/">Home</NavLink>

              <div
                ref={aboutRef}
                className="relative"
                onMouseEnter={() => {
                  if (aboutTimeoutRef.current) {
                    clearTimeout(aboutTimeoutRef.current);
                    aboutTimeoutRef.current = null;
                  }
                  setAboutOpen(true);
                  setServicesOpen(false);
                  setPatientResourcesOpen(false);
                  setTestimonialsOpen(false);
                }}
                onMouseLeave={() => {
                  aboutTimeoutRef.current = setTimeout(() => setAboutOpen(false), 150);
                }}
              >
                <DropdownMenu open={aboutOpen} onOpenChange={setAboutOpen}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="relative px-4 py-2 font-semibold text-gray-700 transition-all duration-300 rounded-lg flex items-center gap-2 group"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = brandBlue;
                        e.currentTarget.style.backgroundColor = 'rgba(39, 168, 224, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgb(55, 65, 81)';
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      About
                      <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                      <span
                        className="absolute bottom-0 left-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full group-hover:left-0"
                        style={{ backgroundColor: brandBlue }}
                      ></span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-56 mt-2 bg-white/95 backdrop-blur-lg border shadow-xl rounded-xl p-2"
                    style={{ borderColor: 'rgba(39, 168, 224, 0.2)' }}
                  >
                    <div className="flex flex-col space-y-1">
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/about-clinic" label="About the Clinic" />
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/dr-avneet" label="Dr. Avneet Dhaliwal" />
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/technology" label="Our technology" />
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/employee-testimonials" label="Our Team" />
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <NavLink href="/cdcp">CDCP</NavLink>


              <div
                ref={servicesRef}
                className="relative"
                onMouseEnter={() => {
                  if (servicesTimeoutRef.current) {
                    clearTimeout(servicesTimeoutRef.current);
                    servicesTimeoutRef.current = null;
                  }
                  setServicesOpen(true);
                  setAboutOpen(false);
                  setPatientResourcesOpen(false);
                  setTestimonialsOpen(false);
                }}
                onMouseLeave={() => {
                  servicesTimeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
                }}
              >
                <DropdownMenu open={servicesOpen} onOpenChange={setServicesOpen}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="relative px-4 py-2 font-semibold text-gray-700 transition-all duration-300 rounded-lg flex items-center gap-2 group"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = brandBlue;
                        e.currentTarget.style.backgroundColor = 'rgba(39, 168, 224, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgb(55, 65, 81)';
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      Services
                      <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                      <span
                        className="absolute bottom-0 left-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full group-hover:left-0"
                        style={{ backgroundColor: brandBlue }}
                      ></span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-80 mt-2 bg-white/95 backdrop-blur-lg border shadow-xl rounded-xl p-2 max-h-96 overflow-y-auto"
                    style={{
                      borderColor: 'rgba(39, 168, 224, 0.2)',
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none'
                    }}
                  >
                    <style>{`
                    .services-dropdown::-webkit-scrollbar {
                      display: none;
                    }
                    .service-category {
                      max-height: 0;
                      overflow: hidden;
                      transition: max-height 0.3s ease-in-out;
                    }
                    .service-category.active {
                      max-height: 500px;
                    }
                    .service-category-trigger.active svg {
                      transform: rotate(180deg);
                    }
                  `}</style>
                    <div className="services-dropdown space-y-1" data-service-group="true">
                      {serviceCategories.map((category, catIndex) => {
                        const categoryServices = dynamicServices.filter(
                          (service) => service.category?._id === category._id || service.category === category._id
                        );
                        const catColor = getSoothingCategoryColor(catIndex);

                        return (
                          <div key={category._id}>
                            <button
                              onClick={(e) => {
                                const trigger = e.currentTarget;
                                const content = trigger.nextElementSibling;
                                const isActive = content?.classList.contains('active');

                                const group = trigger.closest('[data-service-group="true"]');
                                if (group) {
                                  group.querySelectorAll('.service-category').forEach((cat: Element) => {
                                    cat.classList.remove('active');
                                  });
                                  group.querySelectorAll('.service-category-trigger').forEach((btn: Element) => {
                                    btn.classList.remove('active');
                                  });
                                }

                                if (!isActive) {
                                  content?.classList.add('active');
                                  trigger.classList.add('active');
                                }
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = `${catColor}30`;
                                const trigger = e.currentTarget;
                                const content = trigger.nextElementSibling;
                                const isActive = content?.classList.contains('active');

                                if (!isActive) {
                                  const group = trigger.closest('[data-service-group="true"]');
                                  if (group) {
                                    group.querySelectorAll('.service-category').forEach((cat: Element) => {
                                      cat.classList.remove('active');
                                    });
                                    group.querySelectorAll('.service-category-trigger').forEach((btn: Element) => {
                                      btn.classList.remove('active');
                                    });
                                  }
                                  content?.classList.add('active');
                                  trigger.classList.add('active');
                                }
                              }}
                              className="w-full text-left px-3 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-between transition-all service-category-trigger"
                              style={{ backgroundColor: `${catColor}20`, color: catColor }}
                              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = `${catColor}20`)}
                            >
                              {category.displayName}
                              <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                            </button>
                            <div className="service-category ml-2 border-l-2 pl-3 space-y-0.5" style={{ borderColor: `${catColor}50` }}>
                              {categoryServices.map((service) => (
                                <button
                                  key={service._id || service.serviceKey}
                                  onClick={() => navigate(`/services/${service.slug || service.serviceKey}`)}
                                  className="block w-full text-left px-2 py-1.5 text-sm text-gray-600 rounded transition-all"
                                  style={{ backgroundColor: 'transparent' }}
                                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = `${catColor}15`)}
                                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                                >
                                  {service.displayName || service.title}
                                </button>
                              ))}
                              {categoryServices.length === 0 && (
                                <div className="px-2 py-1.5 text-xs text-gray-400 italic">No services yet</div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div
                ref={patientResourcesRef}
                className="relative"
                onMouseEnter={() => {
                  if (patientResourcesTimeoutRef.current) {
                    clearTimeout(patientResourcesTimeoutRef.current);
                    patientResourcesTimeoutRef.current = null;
                  }
                  setPatientResourcesOpen(true);
                  setAboutOpen(false);
                  setServicesOpen(false);
                  setTestimonialsOpen(false);
                }}
                onMouseLeave={() => {
                  patientResourcesTimeoutRef.current = setTimeout(() => setPatientResourcesOpen(false), 150);
                }}
              >
                <DropdownMenu open={patientResourcesOpen} onOpenChange={setPatientResourcesOpen}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="relative px-4 py-2 font-semibold text-gray-700 transition-all duration-300 rounded-lg flex items-center gap-2 group"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = brandBlue;
                        e.currentTarget.style.backgroundColor = 'rgba(39, 168, 224, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgb(55, 65, 81)';
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      Patient Resources
                      <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                      <span
                        className="absolute bottom-0 left-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full group-hover:left-0"
                        style={{ backgroundColor: brandBlue }}
                      ></span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-56 mt-2 bg-white/95 backdrop-blur-lg border shadow-xl rounded-xl p-2"
                    style={{ borderColor: 'rgba(39, 168, 224, 0.2)' }}
                  >
                    <div className="flex flex-col space-y-1">
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/new-patient-form" label="New Patient Form" />
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/insurances-financing" label="Insurances & Financing" />
                      </DropdownMenuItem>

                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/faq" label="FAQ" />
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div
                ref={testimonialsRef}
                className="relative"
                onMouseEnter={() => {
                  if (testimonialsTimeoutRef.current) {
                    clearTimeout(testimonialsTimeoutRef.current);
                    testimonialsTimeoutRef.current = null;
                  }
                  setTestimonialsOpen(true);
                  setAboutOpen(false);
                  setServicesOpen(false);
                  setPatientResourcesOpen(false);
                }}
                onMouseLeave={() => {
                  testimonialsTimeoutRef.current = setTimeout(() => setTestimonialsOpen(false), 150);
                }}
              >
                <DropdownMenu open={testimonialsOpen} onOpenChange={setTestimonialsOpen}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="relative px-4 py-2 font-semibold text-gray-700 transition-all duration-300 rounded-lg flex items-center gap-2 group"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = brandBlue;
                        e.currentTarget.style.backgroundColor = 'rgba(39, 168, 224, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgb(55, 65, 81)';
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      Testimonials
                      <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                      <span
                        className="absolute bottom-0 left-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full group-hover:left-0"
                        style={{ backgroundColor: brandBlue }}
                      ></span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-56 mt-2 bg-white/95 backdrop-blur-lg border shadow-xl rounded-xl p-2"
                    style={{ borderColor: 'rgba(39, 168, 224, 0.2)' }}
                  >
                    <div className="flex flex-col space-y-1">
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/client-testimonials" label="Client Testimonials" />
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <DropdownNavLink href="/employee-testimonials" label="Employee Testimonials" />
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/contact">Contact</NavLink>
            </div>

            {/* Contact & CTA */}
            <div className="hidden lg:flex items-center gap-6">
              <a
                href="tel:6132250225"
                className="flex items-center gap-2 px-4 py-2 transition-all duration-300 rounded-lg hover:shadow-lg group text-white"
                style={{ backgroundColor: '#F38821' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#B57B5E')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F38821')}
              >
                <Phone className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="font-semibold">613-225-0225</span>
              </a>
              {/* <Button 
                className="font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 text-white hover:opacity-90 transition-all duration-300" 
                style={{backgroundColor: brandOrange}}
              >
                Book Now
              </Button> */}
            </div>

            {/* Mobile Menu Button - Circular with animated hamburger */}
            <button
              className="lg:hidden relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg hover:shadow-xl hover:scale-105"
              style={{ backgroundColor: brandBlue }}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center relative">
                {/* Hamburger to X animation */}
                <span
                  className={`absolute w-5 h-0.5 bg-white rounded-full transition-all duration-500 ease-in-out ${open ? 'rotate-45 translate-y-0' : '-translate-y-2'
                    }`}
                ></span>
                <span
                  className={`absolute w-5 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out ${open ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
                    }`}
                ></span>
                <span
                  className={`absolute w-5 h-0.5 bg-white rounded-full transition-all duration-500 ease-in-out ${open ? '-rotate-45 translate-y-0' : 'translate-y-2'
                    }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel - Full screen with curved right edge shape */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ease-in-out ${open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
      >
        {/* Teal Background Panel with curved right edge */}
        <div
          className="absolute top-0 left-0 right-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{
            backgroundColor: brandBlue,
            height: 'auto',
            minHeight: '65vh',
            paddingBottom: '2rem',
            borderRadius: '0 0 100% 0 / 0 0 150px 0',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
            clipPath: open ? 'circle(150% at 100% 0)' : 'circle(0% at 100% 0)',
            opacity: 1,
          }}
        >
          {/* Header with Logo and Close Button */}
          <div className="flex items-center justify-between px-6 py-6">
            <button
              onClick={() => { navigate('/'); setOpen(false); }}
              className="flex items-center space-x-3"
            >
              <img
                src={logo}
                alt="Smile Health Dental"
                width={65}
                height={48}
                className="h-12 w-auto brightness-0 invert"
                loading="eager"
              />
            </button>
            <button
              onClick={() => setOpen(false)}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/30 hover:scale-110"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Menu Items - Enhanced for Usability */}
          <div className="px-6 py-2 space-y-1 overflow-y-auto max-h-[70vh]">

            {/* About Dropdown */}
            <div className="space-y-1">
              <button
                onClick={() => {
                  setMobileAboutOpen(!mobileAboutOpen);
                  setMobileServicesOpen(false);
                  setMobilePatientOpen(false);
                  setMobileTestimonialsOpen(false);
                }}
                className={`flex items-center justify-between w-full p-3 rounded-xl transition-all duration-300 ${mobileAboutOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${mobileAboutOpen ? 'bg-white/20 text-white' : 'bg-white/10 text-white/80'}`}>
                    <Info className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-semibold text-white tracking-wide">About</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-white/70 transition-transform duration-300`}
                  style={{ transform: mobileAboutOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-400 ease-out"
                style={{
                  maxHeight: mobileAboutOpen ? '400px' : '0',
                  opacity: mobileAboutOpen ? 1 : 0,
                }}
              >
                <div className="ml-4 mt-1 pl-4 space-y-1 border-l-2 border-white/20">
                  <button onClick={() => { navigate('/about-clinic'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">About the Clinic</button>
                  <button onClick={() => { navigate('/dr-avneet'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Dr. Avneet Dhaliwal</button>
                  <button onClick={() => { navigate('/technology'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Our Technology</button>
                  <button onClick={() => { navigate('/employee-testimonials'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Our Team</button>
                </div>
              </div>
            </div>
            
            {/* CDCP Mobile Link */}
            <div className="space-y-1">
              <button
                onClick={() => { navigate('/cdcp'); setOpen(false); }}
                className="flex items-center justify-between w-full p-3 rounded-xl transition-all duration-300 hover:bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-white/10 text-white/80">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-semibold text-white tracking-wide">CDCP</span>
                </div>
              </button>
            </div>


            {/* Services Dropdown */}
            <div className="space-y-1">
              <button
                onClick={() => {
                  setMobileServicesOpen(!mobileServicesOpen);
                  setMobileAboutOpen(false);
                  setMobilePatientOpen(false);
                  setMobileTestimonialsOpen(false);
                  setMobileCategoryOpen({});
                }}
                className={`flex items-center justify-between w-full p-3 rounded-xl transition-all duration-300 ${mobileServicesOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${mobileServicesOpen ? 'bg-white/20 text-white' : 'bg-white/10 text-white/80'}`}>
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-semibold text-white tracking-wide">Services</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-white/70 transition-transform duration-300`}
                  style={{ transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-400 ease-out"
                style={{
                  maxHeight: mobileServicesOpen ? '500px' : '0',
                  opacity: mobileServicesOpen ? 1 : 0,
                }}
              >
                <div className="ml-4 mt-1 mb-1 pl-4 space-y-2 border-l-2 border-white/20 max-h-[300px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
                  {serviceCategories.map((category, catIndex) => {
                    const categoryServices = dynamicServices.filter(
                      (service) => service.category?._id === category._id || service.category === category._id
                    );
                    const isCategoryOpen = mobileCategoryOpen[category._id];

                    return (
                      <div key={category._id} className="space-y-1">
                        <button
                          onClick={() => {
                            const isCurrentlyOpen = mobileCategoryOpen[category._id];
                            setMobileCategoryOpen({ [category._id]: !isCurrentlyOpen });
                          }}
                          className="flex items-center justify-between w-full py-1 text-base font-medium text-white/95 hover:text-white transition-colors"
                        >
                          <span>{category.displayName}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300`}
                            style={{ transform: isCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          />
                        </button>
                        <div
                          className="overflow-hidden transition-all duration-300 bg-black/10 rounded-lg"
                          style={{
                            maxHeight: isCategoryOpen ? '300px' : '0',
                            opacity: isCategoryOpen ? 1 : 0,
                          }}
                        >
                          <div className="pl-4 py-1 space-y-1">
                            {categoryServices.map((service) => (
                              <button
                                key={service._id || service.serviceKey}
                                onClick={() => { navigate(`/services/${service.slug || service.serviceKey}`); setOpen(false); }}
                                className="block w-full text-left py-1 text-xs text-white/80 hover:text-white transition-colors"
                              >
                                {service.displayName || service.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Patient Resources Dropdown */}
            <div className="space-y-1">
              <button
                onClick={() => {
                  setMobilePatientOpen(!mobilePatientOpen);
                  setMobileAboutOpen(false);
                  setMobileServicesOpen(false);
                  setMobileTestimonialsOpen(false);
                }}
                className={`flex items-center justify-between w-full p-3 rounded-xl transition-all duration-300 ${mobilePatientOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${mobilePatientOpen ? 'bg-white/20 text-white' : 'bg-white/10 text-white/80'}`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-semibold text-white tracking-wide">Resources</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-white/70 transition-transform duration-300`}
                  style={{ transform: mobilePatientOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-400 ease-out"
                style={{
                  maxHeight: mobilePatientOpen ? '400px' : '0',
                  opacity: mobilePatientOpen ? 1 : 0,
                }}
              >
                <div className="ml-4 mt-1 pl-4 space-y-1 border-l-2 border-white/20">
                  <button onClick={() => { navigate('/new-patient-form'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">New Patient Form</button>
                  <button onClick={() => { navigate('/insurances-financing'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Insurances & Financing</button>

                  <button onClick={() => { navigate('/faq'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">FAQ</button>
                </div>
              </div>
            </div>

            {/* Contact & Locations Dropdown */}
            <div className="space-y-1">
              <button
                onClick={() => {
                  setMobileTestimonialsOpen(!mobileTestimonialsOpen);
                  setMobileAboutOpen(false);
                  setMobileServicesOpen(false);
                  setMobilePatientOpen(false);
                }}
                className={`flex items-center justify-between w-full p-3 rounded-xl transition-all duration-300 ${mobileTestimonialsOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${mobileTestimonialsOpen ? 'bg-white/20 text-white' : 'bg-white/10 text-white/80'}`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-semibold text-white tracking-wide">Contact</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-white/70 transition-transform duration-300`}
                  style={{ transform: mobileTestimonialsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-400 ease-out"
                style={{
                  maxHeight: mobileTestimonialsOpen ? '300px' : '0',
                  opacity: mobileTestimonialsOpen ? 1 : 0,
                }}
              >
                <div className="ml-4 mt-1 pl-4 space-y-1 border-l-2 border-white/20">
                  <button onClick={() => { navigate('/contact'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Contact Us</button>
                  <button onClick={() => { navigate('/blog'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Blog</button>
                  <button onClick={() => { navigate('/client-testimonials'); setOpen(false); }} className="block w-full text-left py-2 text-base text-white/90 hover:text-white hover:translate-x-1 transition-all">Testimonials</button>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 mt-8 pb-8">
            <p className="text-sm text-white/70 mb-3">Follow us today!</p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/smilehealthdentalottawa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#F38821] transition-all"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/smilehealthdentalottawa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#F38821] transition-all"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/smile-health-dental/?originalSubdomain=ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#F38821] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Click outside to close */}
          <div
            className="absolute inset-x-0 bottom-0 top-[80vh] cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </div>
      </div>
    </>
  );
};


export default Navigation;
