import { Shield, CreditCard, CheckCircle, DollarSign, Heart, FileText, Phone, Calendar, Sparkles, Star, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import InsuranceCarousel from "@/components/InsuranceCarousel";
import { Helmet } from "react-helmet";

const InsuranceFinancingPage = () => {
    const navigate = useNavigationWithLoading();
    const brandBlue = '#2B686C';
    const brandOrange = '#F38821';

    return (
        <div className="min-h-screen bg-white">
            <Helmet>
                <title>Dental Insurance & Financing in Ottawa | Affordable Care</title>
                <meta name="description" content="Smile Health accepts most dental insurance plans and offers flexible financing in Ottawa to help you access affordable, high-quality dental care." />
            </Helmet>
            <Navigation />

            {/* Hero Section */}
            <section className="pt-28 pb-16 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandBlue}10 0%, white 50%, ${brandOrange}10 100%)` }}>
                {/* Background Elements */}
                <div className="absolute top-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandBlue }}></div>
                <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full blur-3xl opacity-15" style={{ backgroundColor: brandOrange }}></div>

                <div className="container mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                        {/* Content */}
                        <div className="space-y-6">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-lg text-white relative group" style={{ backgroundColor: brandBlue }}>
                                <div className="absolute inset-0 rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity" style={{ backgroundColor: brandBlue }}></div>
                                <Shield className="w-4 h-4 relative z-10" />
                                <span className="text-sm font-bold tracking-wide uppercase relative z-10">Insurance & Financing</span>
                            </div>

                            {/* Title */}
                            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                                Affordable
                                <br />
                                <span style={{ color: brandOrange }}>
                                    Dental Care
                                </span>
                            </h1>

                            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                                We believe everyone deserves quality dental care. We work with most insurance providers and offer flexible financing options.
                            </p>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-3 pt-2">
                                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/50 text-center hover:-translate-y-1 transition-transform">
                                    <div className="text-2xl font-black" style={{ color: brandBlue }}>100+</div>
                                    <p className="text-xs text-gray-500 font-medium">Insurance Plans</p>
                                </div>
                                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/50 text-center hover:-translate-y-1 transition-transform">
                                    <div className="text-2xl font-black" style={{ color: brandOrange }}>0%</div>
                                    <p className="text-xs text-gray-500 font-medium">Interest Options</p>
                                </div>
                                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/50 text-center hover:-translate-y-1 transition-transform">
                                    <div className="text-2xl font-black" style={{ color: brandBlue }}>Easy</div>
                                    <p className="text-xs text-gray-500 font-medium">Apply Online</p>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-wrap gap-3 pt-2">
                                <Button
                                    className="px-6 py-5 rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                                    style={{ backgroundColor: brandOrange }}
                                >
                                    <Phone className="w-5 h-5 mr-2" />
                                    613-225-0225
                                </Button>
                                <Button
                                    variant="outline"
                                    className="px-6 py-5 rounded-xl font-bold border-2 transition-all bg-white"
                                    style={{ borderColor: brandBlue, color: brandBlue }}
                                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#96BBBE'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#96BBBE'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = brandBlue; e.currentTarget.style.borderColor = brandBlue; }}
                                    onClick={() => navigate('/#emergency-form')}
                                >
                                    <Calendar className="w-5 h-5 mr-2" />
                                    Book Appointment
                                </Button>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative group">
                            <div className="absolute -inset-4 rounded-[2rem] opacity-25" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, ${brandOrange} 100%)` }}></div>
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=500&fit=crop"
                                    alt="Dental Insurance"
                                    className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                                {/* Badge */}
                                <div className="absolute bottom-0 left-0 right-0 p-5">
                                    <div className="backdrop-blur-xl bg-white/95 rounded-2xl p-4 shadow-xl flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: brandOrange }}>
                                            <Heart className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">We Accept Most Plans</h4>
                                            <p className="text-sm text-gray-500">Direct billing available</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Insurance Partners */}
            <section className="py-6 px-6 bg-gray-50">
                <div className="container mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Trusted Insurance Partners</h2>
                        <p className="text-gray-600">We work with major insurance providers</p>
                    </div>
                    <InsuranceCarousel />
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-6 px-6" style={{ background: `linear-gradient(180deg, white 0%, ${brandBlue}08 100%)` }}>
                <div className="container mx-auto">
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandBlue}15` }}>
                            <Star className="w-4 h-4" style={{ color: brandBlue }} />
                            <span className="text-sm font-bold" style={{ color: brandBlue }}>WHY CHOOSE US</span>
                        </div>
                        <h2 className="text-4xl font-black text-gray-900 mb-3">Insurance Benefits</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Making dental care affordable and accessible for everyone
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: Shield, title: "Direct Billing", desc: "We bill your insurance directly so you don't pay out of pocket", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` },
                            { icon: FileText, title: "Free Estimates", desc: "Get a cost estimate before any treatment begins", color: brandOrange, gradient: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` },
                            { icon: Users, title: "All Plans Welcome", desc: "We accept most major insurance providers", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` },
                            { icon: Clock, title: "Quick Claims", desc: "Fast processing of your insurance claims", color: brandOrange, gradient: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` },
                            { icon: Heart, title: "CDCP Accepted", desc: "We participate in the Canadian Dental Care Plan", color: brandBlue, gradient: `linear-gradient(135deg, ${brandBlue} 0%, #96BBBE 100%)` },
                            { icon: CheckCircle, title: "No Surprises", desc: "Clear pricing and transparent billing", color: brandOrange, gradient: `linear-gradient(135deg, ${brandOrange} 0%, #D4A68A 100%)` }
                        ].map((item, idx) => (
                            <div key={idx} className="group relative">
                                <div className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: item.color }}></div>
                                <div className="relative backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all border border-white/50 hover:-translate-y-2">
                                    <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 group-hover:rotate-3 transition-all shadow-md" style={{ background: item.gradient }}>
                                        <item.icon className="w-7 h-7" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                    <div className="mt-3 h-1 w-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: item.color }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Financing Options */}
            <section className="py-6 px-6 bg-white">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                        <div className="space-y-6">
                            <div>
                                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4" style={{ backgroundColor: `${brandOrange}15` }}>
                                    <DollarSign className="w-4 h-4" style={{ color: brandOrange }} />
                                    <span className="text-sm font-bold" style={{ color: brandOrange }}>FINANCING</span>
                                </div>
                                <h2 className="text-4xl font-black text-gray-900 mb-4">Flexible Payment Plans</h2>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Don't let finances stand between you and a healthy smile. We offer flexible financing options to fit your budget.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {[
                                    { title: "0% Interest Options", desc: "Interest-free payment plans available", color: brandOrange },
                                    { title: "Easy Application", desc: "Quick approval process, often same-day", color: brandBlue },
                                    { title: "Low Monthly Payments", desc: "Spread costs over convenient monthly payments", color: brandOrange },
                                    { title: "No Hidden Fees", desc: "Transparent pricing with no surprises", color: brandBlue }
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
                            <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, ${brandBlue} 100%)` }}></div>
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=450&fit=crop"
                                    alt="Flexible Financing"
                                    className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-6 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandOrange} 0%, #a67559 50%, ${brandBlue} 100%)` }}>
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: 'white' }}></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandBlue }}></div>

                <div className="container mx-auto text-center relative z-10">
                    <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Questions About Coverage?</h2>
                    <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                        Contact us to verify your insurance benefits or learn about our financing options
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            className="h-16 px-10 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transition-all"
                            style={{ backgroundColor: brandOrange, color: 'white' }}
                            onClick={() => navigate('/#emergency-form')}
                        >
                            <Calendar className="w-5 h-5 mr-2" />
                            Book Consultation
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

export default InsuranceFinancingPage;
