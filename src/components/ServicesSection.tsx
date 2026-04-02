import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, X, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { BACKEND_URL } from "@/lib/utils";
import dentalCleaning from "@/assets/general_dentistry_smiling.webp";
import perfectSmile from "@/assets/perfect-smile.webp";
import restorativeDentistry from "@/assets/invisalign-treatment.webp";

const mainServices = [
  {
    id: 1,
    title: "General Dentistry",
    description: "Comprehensive preventive and routine dental care for the whole family",
    image: dentalCleaning,
    subServices: [
      "Emergency Dentistry",
      "Dental Exams & Cleanings",
      "Family Dentistry",
      "Kids Dentistry",
      "Tooth Extractions",
      "Dental Fillings",
      "Dental Sealants",
      "Nitrous Sedation",
      "Night Guards"
    ]
  },
  {
    id: 2,
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with modern cosmetic dental treatments",
    image: perfectSmile,
    subServices: [
      "Dental Bonding",
      "Dental Crowns",
      "Teeth Whitening",
      "Dental Veneers",
      "Clear Aligners"
    ]
  },
  {
    id: 3,
    title: "Restorative Dentistry",
    description: "Restore function and beauty to damaged or missing teeth",
    image: restorativeDentistry,
    subServices: [
      "Dental Bridges",
      "Dental Implants",
      "Partial Dentures",
      "TMJ Consult",
      "Root Canal Therapy"
    ]
  }
];

const ServicesSection = ({ data }: { data?: any }) => {
  const navigate = useNavigationWithLoading();
  const [expandedService, setExpandedService] = useState<number | null>(1);
  const [selectedModalService, setSelectedModalService] = useState<number | null>(null);
  const [publishedServices, setPublishedServices] = useState<any[] | null>(null);
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  const title = data?.title || "Complete Dental Care Under One Roof";
  const subtitle = data?.subtitle || "Our Services";
  const description = data?.description || "From preventive care to advanced treatments, we offer a full spectrum of dental services designed to meet all your oral health needs.";

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/services`);
        if (!res.ok) return;
        const payload = await res.json();
        const list = (payload && payload.data && payload.data.servicePages) ? payload.data.servicePages : payload.servicePages || payload;
        setPublishedServices(list.map((s: any, idx: number) => ({ id: `svc-${idx}`, title: s.title, description: s.description, image: s.previewImage || s.image || null, slug: s.slug })));
      } catch (e) {
        // keep static fallback
      }
    };

    fetchServices();
  }, []);

  return (
    <section id="services" className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 max-w-3xl mx-auto">
          <p className="orange-minimalist font-bold tracking-widest uppercase mb-3 text-xs sm:text-sm">{subtitle}</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-center" style={{ color: 'rgb(17,24,39)' }}>{title}</h2>
          <p className="text-base sm:text-lg text-gray-600">{description}</p>
        </div>

        {/* Main Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {mainServices.map((service, index) => {
            const displayImage = data?.mainServiceImages?.[index] || service.image;
            return (
              <div key={service.id} className="cursor-pointer group">
                <Card
                  className={`overflow-hidden border-0 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl`}
                >
                  <div className="relative h-56 overflow-hidden bg-gray-200">
                    <img
                      src={displayImage}
                      alt={service.title}
                      width={400}
                      height={224}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: brandBlue }}>
                      {service.subServices ? service.subServices.length : 'More'} Services
                    </span>
                    <Button
                      onClick={() => setSelectedModalService(service.id)}
                      className="text-white text-sm py-2 px-4 rounded-lg hover:shadow-lg transition-all"
                      style={{ backgroundColor: brandOrange }}
                      aria-label={`View details for ${service.title}`}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

        {/* Additional Services from Admin - Skeleton for CLS Prevention */}
        {publishedServices === null ? (
          <div className="mb-16">
            <div className="text-center mb-8 mx-auto max-w-sm">
              <div className="h-8 bg-gray-100 rounded-lg w-48 mx-auto mb-3 animate-pulse"></div>
              <div className="h-4 bg-gray-100 rounded-lg w-64 mx-auto animate-pulse"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((_, i) => (
                <div 
                  key={i} 
                  className={`overflow-hidden border-0 rounded-2xl shadow-lg h-[340px] bg-white flex flex-col animate-pulse border border-gray-100 ${
                    i === 1 ? 'hidden md:flex' : i === 2 ? 'hidden lg:flex' : 'flex'
                  }`}
                >
                  <div className="relative h-48 bg-gray-200"></div>
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-3"></div>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded-md w-full"></div>
                        <div className="h-3 bg-gray-200 rounded-md w-5/6"></div>
                      </div>
                    </div>
                    <div className="pt-4 mt-auto">
                      <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : publishedServices && publishedServices.length > 0 ? (
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="orange-minimalist font-bold text-2xl mb-4">Additional Services</h3>
              <p className="text-gray-600">Specialized treatments tailored to your needs</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedServices.map((service) => (
                <div key={service.id} className="cursor-pointer group">
                  <Card
                    className="overflow-hidden border-0 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl h-full"
                  >
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          width={400}
                          height={192}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                          <span className="text-4xl text-blue-500">🏥</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    </div>
                    <CardContent className="p-6 space-y-4 flex-1 flex flex-col">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                        <p className="text-gray-600 text-sm line-clamp-3">{service.description || 'Professional dental care service'}</p>
                      </div>
                      <div className="pt-4 border-t border-gray-200">
                        <Button
                          onClick={() => window.open(`/services/${service.slug}`, '_self')}
                          className="w-full text-white text-sm py-2 px-4 rounded-lg hover:shadow-lg transition-all"
                          style={{ backgroundColor: brandOrange }}
                        >
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Benefits Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border-2" style={{ borderColor: `${brandBlue}20` }}>
          <h3 className="orange-minimalist mb-8 text-center">Why Choose Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto transform hover:scale-110 transition-transform" style={{ backgroundImage: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` }}>
                <span className="text-2xl font-bold text-white">✓</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Expert Team</h4>
              <p className="text-gray-600 text-sm">Highly skilled dentists with years of experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto transform hover:scale-110 transition-transform" style={{ backgroundImage: `linear-gradient(135deg, ${brandOrange} 0%, #f59e0b 100%)` }}>
                <span className="text-2xl font-bold text-white">✓</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Advanced Technology</h4>
              <p className="text-gray-600 text-sm">Latest equipment and digital imaging</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto transform hover:scale-110 transition-transform" style={{ backgroundImage: `linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)` }}>
                <span className="text-2xl font-bold text-white">✓</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Patient Comfort</h4>
              <p className="text-gray-600 text-sm">Gentle care in a relaxing environment</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            variant="teal"
            className="text-white text-lg px-10 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all font-bold"
            onClick={() => navigate('/#emergency-form')}
          >
            Request an Appointment Today
          </Button>
        </div>

        {/* Modal */}
        {selectedModalService && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
            <style>{`
              .modal-scroll::-webkit-scrollbar {
                display: none;
              }
              .modal-scroll {
                scrollbar-width: none;
                -ms-overflow-style: none;
              }
            `}</style>
            <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto modal-scroll rounded-3xl border-0 shadow-2xl">
              <CardContent className="p-0">
                {/* Modal Header with Image */}
                <div className="relative h-48 overflow-hidden" style={{ backgroundColor: '#f5f5f5' }}>
                  <img
                    src={data?.mainServiceImages?.[selectedModalService - 1] || mainServices.find(s => s.id === selectedModalService)?.image}
                    alt="Service"
                    width={600}
                    height={192}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-center justify-center">
                    <div className="text-center text-white">
                      <h2 className="text-4xl font-bold mb-2">
                        {mainServices.find(s => s.id === selectedModalService)?.title}
                      </h2>
                      <div className="h-1 w-24 mx-auto rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.5)' }}></div>
                    </div>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-8">
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedModalService(null)}
                    className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>

                  {/* Description */}
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {mainServices.find(s => s.id === selectedModalService)?.description}
                  </p>

                  {/* Services Count Badge */}
                  <div className="mb-6 inline-block px-4 py-2 rounded-full" style={{ backgroundColor: `${brandBlue}15`, border: `2px solid ${brandBlue}` }}>
                    <span className="font-bold" style={{ color: brandBlue }}>
                      {mainServices.find(s => s.id === selectedModalService)?.subServices.length} Available Treatments
                    </span>
                  </div>

                  {/* Sub-services Grid */}
                  <div className="mb-8">
                    <h3 className="font-bold text-2xl text-gray-900 mb-6 flex items-center gap-3">
                      <div className="w-1 h-8 rounded-full" style={{ backgroundColor: brandBlue }}></div>
                      Available Services
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mainServices
                        .find(s => s.id === selectedModalService)
                        ?.subServices.map((subService, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-4 p-5 rounded-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105 cursor-pointer group"
                            style={{ backgroundColor: `${brandBlue}08`, border: `1.5px solid ${brandBlue}20` }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = `${brandBlue}15`;
                              e.currentTarget.style.borderColor = `${brandBlue}40`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = `${brandBlue}08`;
                              e.currentTarget.style.borderColor = `${brandBlue}20`;
                            }}
                          >
                            <div
                              className="w-3 h-3 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"
                              style={{ backgroundColor: brandBlue }}
                            ></div>
                            <span className="text-gray-700 font-semibold text-base group-hover:text-gray-900">{subService}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8"></div>

                  {/* Benefits */}
                  <div className="mb-8 p-6 rounded-2xl" style={{ backgroundColor: `${brandOrange}10`, border: `1.5px solid ${brandOrange}20` }}>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span style={{ color: brandOrange }}>✓</span> Why Choose This Service?
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-center gap-2"><span style={{ color: brandOrange }}>•</span> Expert, experienced professionals</li>
                      <li className="flex items-center gap-2"><span style={{ color: brandOrange }}>•</span> State-of-the-art technology</li>
                      <li className="flex items-center gap-2"><span style={{ color: brandOrange }}>•</span> Personalized treatment plans</li>
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 sticky bottom-0 pt-4 -mx-8 px-8 pb-8" style={{ backgroundColor: '#fafafa', borderTop: `1px solid ${brandBlue}20` }}>
                    <Button
                      onClick={() => setSelectedModalService(null)}
                      variant="outline"
                      className="flex-1 py-3 rounded-xl border-2 font-semibold text-base transition-all hover:shadow-lg"
                      style={{ borderColor: brandBlue, color: brandBlue }}
                    >
                      Close
                    </Button>
                    <Button
                      variant="teal"
                      className="flex-1 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all text-base"
                      onClick={() => {
                        setSelectedModalService(null);
                        navigate('/#emergency-form');
                      }}
                    >
                      Request an Appointment
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
