import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { Helmet } from "react-helmet";

const ContactPage = () => {
  const brandBlue = '#2B686C';
  const lightBlue = '#2B686C';
  const brandOrange = '#F38821';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitted(true);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } finally {
      setLoading(false);
    }
  };




  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Contact Smile Health Dental in Ottawa | Book Now</title>
        <meta name="description" content="Contact Smile Health Dental in Ottawa to schedule your appointment. We are conveniently located and ready to assist with all your dental needs." />
        <script type="text/javascript"
          src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDtLk_VKT1kaYTApFQYNG98M30Kp8YEghU&sensor=false&ver=3.0.0&sensor=false">
        </script>
      </Helmet>
      <AnnouncementBar />
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-12 md:py-8 overflow-hidden" style={{ background: `linear-gradient(135deg, #F38821 0%, #a67559 100%)` }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full -ml-48 -mt-48" style={{ backgroundColor: '#ffffff' }}></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full -mr-48 -mb-48" style={{ backgroundColor: '#ffffff' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
              Ready to get in touch with us? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 md:py-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              {/* Address */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(43, 104, 108, 0.06)', border: `2px solid rgba(43, 104, 108, 0.15)` }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full flex-shrink-0" style={{ backgroundColor: `${brandOrange}20` }}>
                    <MapPin className="w-6 h-6" style={{ color: brandOrange }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-foreground">Address</h3>
                    <address className="not-italic text-muted-foreground space-y-1 leading-relaxed">
                      <p>888 Meadowlands Drive East</p>
                      <p>Unit 9</p>
                      <p>Ottawa, ON K2C 3R2</p>
                      <p className="pt-2 text-sm">Canada</p>
                    </address>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(43, 104, 108, 0.06)', border: `2px solid rgba(43, 104, 108, 0.15)` }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full flex-shrink-0" style={{ backgroundColor: `${lightBlue}20` }}>
                    <Phone className="w-6 h-6" style={{ color: lightBlue }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-foreground">Phone</h3>
                    <a href="tel:+16132250225" className="text-lg font-semibold" style={{ color: lightBlue }}>
                      613-225-0225
                    </a>
                    <p className="text-sm text-muted-foreground mt-2">
                      Our friendly front-desk team is here to answer
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(43, 104, 108, 0.06)', border: `2px solid rgba(43, 104, 108, 0.15)` }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full flex-shrink-0" style={{ backgroundColor: `${brandOrange}20` }}>
                    <Mail className="w-6 h-6" style={{ color: brandOrange }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-foreground">Email</h3>
                    <a href="mailto:smilehealthdental@gmail.com" className="text-lg font-semibold break-all" style={{ color: brandOrange }}>
                      smilehealthdental@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(43, 104, 108, 0.06)', border: `2px solid rgba(43, 104, 108, 0.15)` }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full flex-shrink-0" style={{ backgroundColor: `${lightBlue}20` }}>
                    <Clock className="w-6 h-6" style={{ color: lightBlue }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-foreground">Office Hours</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Tuesday – Thursday:</span>
                        <span className="font-semibold">9 am – 5 pm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Friday – Saturday:</span>
                        <span className="font-semibold">9 am – 3 pm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday – Monday:</span>
                        <span className="font-semibold">Closed</span>
                      </div>
                      <p className="pt-2 text-xs italic">
                        Hours may vary on holidays—please call ahead.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl p-8 md:p-10 shadow-xl" style={{ backgroundColor: 'rgba(43, 104, 108, 0.04)', border: `2px solid rgba(43, 104, 108, 0.1)` }}>
                <h2 className="text-3xl font-bold mb-2 text-foreground">Send us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                {submitted && (
                  <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#F3882120', border: `2px solid #F38821` }}>
                    <p className="text-orange-700 font-semibold">Thank you! Your message has been sent successfully.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">
                        First Name <span style={{ color: brandOrange }}>*</span>
                      </label>
                      <Input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="John"
                        className="border-2 border-gray-200 focus:border-[#2B686C] focus:outline-none rounded-lg px-4 py-3"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">
                        Last Name <span style={{ color: brandOrange }}>*</span>
                      </label>
                      <Input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Doe"
                        className="border-2 border-gray-200 focus:border-[#2B686C] focus:outline-none rounded-lg px-4 py-3"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Email Address <span style={{ color: brandOrange }}>*</span>
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="border-2 border-gray-200 focus:border-[#2B686C] focus:outline-none rounded-lg px-4 py-3"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Message <span style={{ color: brandOrange }}>*</span>
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your dental needs or any questions you have..."
                      rows={6}
                      className="border-2 border-gray-200 focus:border-[#2B686C] focus:outline-none rounded-lg px-4 py-3 resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full text-white font-bold text-base py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    style={{ backgroundColor: '#2B686C' }}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map or Additional Info Section */}
      <section className="py-8 md:py-10 bg-gradient-to-b from-white to-[#96BBBE]/10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Questions? We're Here to Help
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether it's your first visit or you're a returning patient, don't hesitate to reach out. Our dedicated team is committed to providing you with the highest quality dental care.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-8 rounded-xl" style={{ backgroundColor: `${lightBlue}10` }}>
              <div className="text-4xl font-bold mb-2" style={{ color: lightBlue }}>
                24/7
              </div>
              <p className="text-foreground font-semibold mb-2">Online Scheduling</p>
              <p className="text-sm text-muted-foreground">
                Book your appointment anytime, anywhere at your convenience
              </p>
            </div>

            <div className="text-center p-8 rounded-xl" style={{ backgroundColor: `${brandOrange}10` }}>
              <div className="text-4xl font-bold mb-2" style={{ color: brandOrange }}>
                Fast
              </div>
              <p className="text-foreground font-semibold mb-2">Response Time</p>
              <p className="text-sm text-muted-foreground">
                We respond to all inquiries within 24 business hours
              </p>
            </div>

            <div className="text-center p-8 rounded-xl" style={{ backgroundColor: `${brandBlue}10` }}>
              <div className="text-4xl font-bold mb-2" style={{ color: brandBlue }}>
                Expert
              </div>
              <p className="text-foreground font-semibold mb-2">Care Team</p>
              <p className="text-sm text-muted-foreground">
                Our experienced team is ready to address all your dental needs
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
