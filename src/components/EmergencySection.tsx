import { Button } from "@/components/ui/button";
import { useState } from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import emergencyImage from "@/assets/pediatric-dentistry.webp";
import ThankYouModal from "@/components/ThankYouModal";
import { BACKEND_URL } from "@/lib/utils";

const EmergencySection = ({ data }: { data?: any }) => {
  const brandBlue = 'var(--primary-brand, #2B686C)';
  const brandOrange = 'var(--secondary-brand, #F38821)';

  const title = data?.title || "Emergency Care Available";
  const description = data?.description || "Same-day appointments for urgent needs";
  const phone = data?.phone || "613-225-0225";
  const buttonText = data?.buttonText || "Request Appointment";
  const displayImage = data?.image || emergencyImage;

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    preferredTime: '',
    preferredDate: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
          formType: 'emergency',
          formData: formData
        }),
      });

      const data = await response.json();

      if (data.success) {
        setShowThankYou(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          preferredTime: '',
          preferredDate: '',
        });
      } else {
        console.error('Submission failed:', data);
        alert(`Failed to submit form: ${data.message || 'Please try again.'}`);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert(`An error occurred: ${error}. Please check console for details.`);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>
      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Request Received!"
        message="Thank you for contacting us. We'll review your emergency request and get back to you as soon as possible."
      />
      <section id="emergency-form" className="py-10 sm:py-12 lg:py-14 relative overflow-hidden w-full" style={{ background: 'linear-gradient(135deg, rgba(255, 244, 230, 0.5) 0%, rgba(240, 249, 255, 0.4) 100%)' }}>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-100/20 to-sky-100/20 rounded-full blur-3xl -mr-32 sm:-mr-48 -mt-32 sm:-mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-tr from-blue-100/20 to-cyan-100/20 rounded-full blur-3xl -ml-32 sm:-ml-48 -mb-32 sm:-mb-48"></div>

        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Form Section */}
              <div className="p-6 sm:p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-white">
                <div className="mb-6 sm:mb-8">
                  <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full" style={{ backgroundColor: 'rgba(43, 104, 108, 0.1)', color: '#2B686C' }}>
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-widest">Urgent Care</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-gray-900">{title}</h2>
                <p className="text-sm sm:text-base text-gray-600 mb-1">{description}</p>
                <p className="text-xs text-gray-500 mb-6">Call {phone} for immediate assistance</p>

                {submitted && (
                  <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-semibold text-green-900">Request submitted!</p>
                      <p className="text-sm text-green-700">We'll contact you shortly to confirm your appointment.</p>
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
                      Describe Your Emergency <span style={{ color: brandOrange }}>*</span>
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your dental emergency..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300 resize-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Preferred Time
                      </label>
                      <input
                        type="time"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300"
                      />
                      <p className="text-xs text-gray-500 mt-2 font-medium">Eastern Time (ET)</p>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-all hover:border-gray-300"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full font-bold py-4 rounded-xl text-white hover:opacity-90 transition-all duration-300 text-base uppercase tracking-wide shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: brandOrange }}
                  >
                    {isSubmitting ? 'Submitting...' : buttonText}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">We'll respond within 1 hour during business hours</p>
                </form>
              </div>

              {/* Image Section */}
              <div className="hidden lg:block relative overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
                <img
                  src={displayImage}
                  alt="Emergency dental care"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />

                {/* Floating badge */}
                <div className="absolute bottom-8 left-8 bg-white rounded-2xl shadow-2xl p-6 max-w-sm backdrop-blur-sm bg-white/95">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-600">Available Now</span>
                  </div>
                  <p className="text-sm text-gray-700 font-semibold">Same-day emergency appointments available</p>
                  <p className="text-xs text-gray-500 mt-2">Call or request an appointment to confirm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 max-w-4xl mx-auto">
            <div className="text-center p-4 sm:p-0">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full mb-3 hover:scale-110 transition-transform duration-300" style={{ backgroundColor: 'rgba(39, 168, 224, 0.15)' }}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: brandBlue }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">Experienced Care</h3>
              <p className="text-xs sm:text-sm text-gray-600">Expert emergency dentists on staff</p>
            </div>
            <div className="text-center p-4 sm:p-0">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full mb-3 hover:scale-110 transition-transform duration-300" style={{ backgroundColor: 'rgba(243, 136, 33, 0.15)' }}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: brandOrange }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">Fast Response</h3>
              <p className="text-xs sm:text-sm text-gray-600">Same-day appointments available</p>
            </div>
            <div className="text-center p-4 sm:p-0">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full mb-3 hover:scale-110 transition-transform duration-300" style={{ backgroundColor: 'rgba(39, 168, 224, 0.15)' }}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: brandBlue }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">Modern Tech</h3>
              <p className="text-xs sm:text-sm text-gray-600">State-of-the-art equipment</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EmergencySection;
