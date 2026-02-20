import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { Helmet } from "react-helmet";
import ThankYouModal from "@/components/ThankYouModal";
import { BACKEND_URL } from "@/lib/utils";

const ContactPage = () => {
  const brandBlue = '#2B686C';
  const lightBlue = '#2B686C';
  const brandOrange = '#F38821';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    phone: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/form-submissions/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: 'contact',
          formData: formData
        }),
      });

      const data = await response.json();

      if (data.success) {
        setShowThankYou(true);
        setSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          phone: '',
        });
      } else {
        console.error('Submission failed:', data);
        alert(`Failed to submit form: ${data.message || 'Please try again.'}`);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert(`An error occurred. Please check console for details.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Contact Smile Health Dental in Ottawa | Book Now</title>
        <meta name="description" content="Contact Smile Health Dental in Ottawa to schedule your appointment. We are conveniently located and ready to assist with all your dental needs." />
      </Helmet>

      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Message Received!"
        message="Thank you for contacting us. We'll review your message and get back to you as soon as possible."
      />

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
                  <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-semibold text-green-900">Message sent!</p>
                      <p className="text-sm text-green-700">We'll get back to you shortly.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Full Name <span style={{ color: brandOrange }}>*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          name="firstName"
                          placeholder="First Name"
                          value={formData.firstName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-2 transition-all hover:border-gray-300"
                          style={{ borderColor: 'rgb(229, 231, 235)' }}
                          required
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          name="lastName"
                          placeholder="Last Name"
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Email Address <span style={{ color: brandOrange }}>*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Phone Number <span style={{ color: brandOrange }}>*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="(123) 456-7890"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Your Message <span style={{ color: brandOrange }}>*</span>
                    </label>
                    <textarea
                      name="message"
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300 resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full font-bold py-4 rounded-xl text-white hover:opacity-90 transition-all duration-300 text-base uppercase tracking-wide shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: brandOrange }}
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message'}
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
