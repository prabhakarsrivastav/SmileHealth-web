import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { toast } from '@/hooks/use-toast';
import { AlertCircle, CheckCircle, ArrowRight, Clock, FileText, Heart, Zap, Sparkles, Shield, Users } from 'lucide-react';
import heroImg from '@/assets/service1/placeholder1.webp';
import { BACKEND_URL } from '@/lib/utils';
import { Helmet } from 'react-helmet';

const NewPatientForm = () => {
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Canada',
    addressLine1: '',
    addressLine2: '',
    city: '',
    province: '',
    postalCode: '',
    preferredDate: '',
    message: '',
    hasInsurance: '',
    gender: '',
    referralSource: '',
    referralName: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    if (!formData.addressLine1.trim()) newErrors.addressLine1 = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.province) newErrors.province = 'Province is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.hasInsurance) newErrors.hasInsurance = 'Please select insurance status';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      try {
        await fetch(`${BACKEND_URL}/api/new-patients/submit`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            formData: formData
          }),
        });
        setIsSubmitted(true);
        try {
          toast({ title: 'Registration submitted', description: "We'll contact you soon to confirm your appointment.", variant: 'default' });
        } catch (e) {
          // ignore toast errors
        }
        setTimeout(() => {
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            country: 'Canada',
            addressLine1: '',
            addressLine2: '',
            city: '',
            province: '',
            postalCode: '',
            preferredDate: '',
            message: '',
            hasInsurance: '',
            gender: '',
            referralSource: '',
            referralName: '',
          });
          setIsSubmitted(false);
        }, 3000);
      } catch (error) {
        console.error('Error submitting form:', error);
        try {
          toast({ title: 'Submission failed', description: 'Error submitting form. Please try again.', variant: 'destructive' });
        } catch (e) {
          // ignore toast errors
        }
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const provinces = [
    'Alberta',
    'British Columbia',
    'Manitoba',
    'New Brunswick',
    'Newfoundland and Labrador',
    'Northwest Territories',
    'Nova Scotia',
    'Nunavut',
    'Ontario',
    'Prince Edward Island',
    'Quebec',
    'Saskatchewan',
    'Yukon',
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>New Patient Dental Forms in Ottawa | Smile Health</title>
        <meta name="description" content="Complete your new patient dental forms online for Smile Health in Ottawa to save time at your first appointment and ensure a smooth check-in process." />
      </Helmet>
      <Navigation />

      {/* --- HERO: mirror of Insurance/Financing page style --- */}
      <section className="relative lg:py-48 overflow-hidden z-10">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Comfortable dental environment"
            className="w-full h-full object-cover grayscale-[10%]"
          />
          {/* Teal Overlay */}
          <div className="absolute inset-0 bg-[#2B686C]/85 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B686C] via-[#2B686C]/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md mb-6 relative group">
              <div className="absolute inset-0 rounded-full bg-white/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="w-2 h-2 rounded-full bg-white animate-pulse relative z-10"></span>
              <span className="text-sm font-medium tracking-[0.15em] uppercase opacity-95 relative z-10">New Patient Registration</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight">
              <span className="block text-white">Register with Smile Health,</span>
              <span className="block italic font-light text-white/95">fast. secure. easy.</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-4">
              Fill out our quick registration and we'll contact you to confirm your first appointment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                className="h-14 px-10 rounded-full text-white text-lg font-semibold hover:opacity-90 transition-all shadow-xl hover:shadow-2xl hover:scale-105 relative group"
                style={{ backgroundColor: '#F38821' }}
              >
                <div className="absolute inset-0 rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity" style={{ backgroundColor: '#F38821' }}></div>
                <span className="relative z-10 flex items-center">Start Registration</span>
              </Button>
              <Button
                className="h-14 px-10 rounded-full text-white text-lg font-semibold border-2 bg-white/10 hover:bg-white/20 transition-all hover:scale-105"
                style={{ borderColor: 'rgba(255,255,255,0.8)' }}
              >
                Learn About Visits <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {isSubmitted && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F38821]/20 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#2B686C]/20 to-transparent rounded-full blur-2xl"></div>
            <div className="text-center relative z-10">
              <div className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-500 relative" style={{ background: 'linear-gradient(135deg, #F38821 0%, #D4A68A 100%)' }}>
                <div className="absolute inset-0 rounded-full blur-lg opacity-40" style={{ backgroundColor: '#F38821' }}></div>
                <CheckCircle className="w-12 h-12 text-white relative z-10" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Congratulations!</h2>
              <p className="text-lg text-gray-600 mb-6">
                Your registration has been submitted successfully.
              </p>
              <div className="bg-gradient-to-r from-[#2B686C]/10 to-[#96BBBE]/10 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-700">
                  We'll contact you soon at <span className="font-semibold">{formData.email}</span> to confirm your first appointment.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Expected response time: 24-48 hours</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Form Section with Advanced Styling */}
      <section className="py-8 px-6 bg-gradient-to-br from-slate-50 via-white to-[#96BBBE]/10">
        <div className="container mx-auto max-w-4xl">

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border-2 border-gray-200 hover:shadow-2xl transition-shadow duration-300">
            <style>{`
                  @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                  }
                  @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                  }
                  @keyframes shimmer {
                    0%, 100% { background-position: 200% center; }
                    50% { background-position: -200% center; }
                  }
                  @keyframes glow {
                    0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
                    50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.5); }
                  }
                  .animate-fade-in {
                    animation: fadeIn 0.8s ease-out;
                  }
                  .animate-slide-down {
                    animation: slideDown 0.5s ease-out;
                  }
                  .form-section {
                    animation: fadeIn 0.6s ease-out forwards;
                  }
                  .form-section:nth-child(1) { animation-delay: 0s; }
                  .form-section:nth-child(2) { animation-delay: 0.1s; }
                  .form-section:nth-child(3) { animation-delay: 0.2s; }
                  input:focus, select:focus, textarea:focus {
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                    animation: glow 2s ease-in-out infinite;
                    border-color: rgb(59, 130, 246);
                  }
                  input, select, textarea {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%);
                    color: rgb(15, 23, 42);
                    border: 2px solid rgb(226, 232, 240);
                    transition: all 0.3s ease;
                  }
                  input:hover, select:hover, textarea:hover {
                    border-color: rgb(148, 163, 184);
                    background: rgba(255, 255, 255, 1);
                  }
                  input::placeholder, textarea::placeholder {
                    color: rgb(100, 116, 139);
                    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.05), transparent);
                    background-size: 200% 100%;
                    animation: shimmer 3s ease-in-out infinite;
                  }
                  .form-group {
                    position: relative;
                    overflow: hidden;
                  }
                  .form-group::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
                    transition: left 0.5s;
                  }
                  .form-group:hover::before {
                    left: 100%;
                  }
                `}</style>
            {/* Personal Information Section */}
            <div className="mb-4 form-section">
              <div className="flex items-center gap-4 mb-4 pb-6 border-b-2" style={{ borderColor: '#2B686C' }}>
                <div className="w-12 h-12 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg relative" style={{ background: 'linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)' }}>
                  <div className="absolute inset-0 rounded-xl blur-md opacity-30" style={{ backgroundColor: '#2B686C' }}></div>
                  <span className="relative z-10">1</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Personal Information</h2>
                  <p className="text-gray-600 text-sm mt-1">Tell us about yourself</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="form-group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    First Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all duration-300 ${errors.firstName ? 'border-red-500' : 'border-gray-300'
                      }`}
                    onFocus={(e) => e.target.style.borderColor = '#2B686C'}
                    onBlur={(e) => e.target.style.borderColor = errors.firstName ? '#EF4444' : '#D1D5DB'}
                    placeholder="Enter your first name"
                  />
                  {errors.firstName && <p className="text-red-400 text-sm mt-1">{errors.firstName}</p>}
                </div>

                <div className="form-group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Last Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all duration-300 ${errors.lastName ? 'border-red-500' : 'border-gray-600 focus:border-blue-500'
                      }`}
                    placeholder="Enter your last name"
                  />
                  {errors.lastName && <p className="text-red-400 text-sm mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="form-group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-all duration-300 ${errors.email ? 'border-red-500' : 'border-gray-600 focus:border-blue-500'
                      }`}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                </div>

                <div className="form-group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-300"
                    placeholder="(123) 456-7890"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-300"
                  >
                    <option value="">Select Gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Prefer not to disclose</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Do you have insurance?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300" style={{ borderColor: formData.hasInsurance === 'Yes' ? '#2B686C' : '#999' }}>
                        <input
                          type="radio"
                          name="hasInsurance"
                          value="Yes"
                          checked={formData.hasInsurance === 'Yes'}
                          onChange={handleChange}
                          className="w-3 h-3 hidden"
                        />
                        {formData.hasInsurance === 'Yes' && <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#2B686C' }}></div>}
                      </div>
                      <span className="text-gray-700 group-hover:transition-all group-hover:duration-300" style={{ color: formData.hasInsurance === 'Yes' ? '#2B686C' : 'inherit' }}>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300" style={{ borderColor: formData.hasInsurance === 'No' ? '#2B686C' : '#999' }}>
                        <input
                          type="radio"
                          name="hasInsurance"
                          value="No"
                          checked={formData.hasInsurance === 'No'}
                          onChange={handleChange}
                          className="w-3 h-3 hidden"
                        />
                        {formData.hasInsurance === 'No' && <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#2B686C' }}></div>}
                      </div>
                      <span className="text-gray-700 group-hover:transition-all group-hover:duration-300" style={{ color: formData.hasInsurance === 'No' ? '#2B686C' : 'inherit' }}>No</span>
                    </label>
                  </div>
                  {errors.hasInsurance && <p className="text-red-400 text-sm mt-1">{errors.hasInsurance}</p>}
                </div>
              </div>
            </div>

            {/* Address Information Section */}
            <div className="mb-4 pb-4 form-section" style={{ borderBottom: '2px solid #F38821' }}>
              <div className="flex items-center gap-4 mb-4 pb-6" style={{ borderBottom: '2px solid #F38821' }}>
                <div className="w-12 h-12 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg relative" style={{ background: 'linear-gradient(135deg, #F38821 0%, #D4A68A 100%)' }}>
                  <div className="absolute inset-0 rounded-xl blur-md opacity-30" style={{ backgroundColor: '#F38821' }}></div>
                  <span className="relative z-10">2</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Address Information</h2>
                  <p className="text-gray-600 text-sm mt-1">Where can we find you?</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Country</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                >
                  <option value="Canada">Canada</option>
                  <option value="USA">USA</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Address Line 1 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition ${errors.addressLine1 ? 'border-red-500' : 'border-gray-200'
                    }`}
                  placeholder="Street address"
                />
                {errors.addressLine1 && <p className="text-red-500 text-sm mt-1">{errors.addressLine1}</p>}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Address Line 2</label>
                <input
                  type="text"
                  name="addressLine2"
                  value={formData.addressLine2}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  placeholder="Apartment, suite, etc. (optional)"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition ${errors.city ? 'border-red-500' : 'border-gray-200'
                      }`}
                    placeholder="City"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Province <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="province"
                    value={formData.province}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition ${errors.province ? 'border-red-500' : 'border-gray-200'
                      }`}
                  >
                    <option value="">Select Province</option>
                    {provinces.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                  {errors.province && <p className="text-red-500 text-sm mt-1">{errors.province}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Postal Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition ${errors.postalCode ? 'border-red-500' : 'border-gray-200'
                      }`}
                    placeholder="A1A 1A1"
                  />
                  {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>}
                </div>
              </div>
            </div>

            {/* Appointment & Additional Information Section */}
            <div className="mb-4 form-section">
              <div className="flex items-center gap-4 mb-4 pb-6" style={{ borderBottom: '2px solid #2B686C' }}>
                <div className="w-12 h-12 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg relative" style={{ background: 'linear-gradient(135deg, #2B686C 0%, #96BBBE 100%)' }}>
                  <div className="absolute inset-0 rounded-xl blur-md opacity-30" style={{ backgroundColor: '#2B686C' }}></div>
                  <span className="relative z-10">3</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Appointment & Information</h2>
                  <p className="text-gray-600 text-sm mt-1">Final details to get started</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Preferred Appointment Date</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Message / Reason for Visit <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition resize-none ${errors.message ? 'border-red-500' : 'border-gray-200'
                    }`}
                  placeholder="Please tell us about the reason for your visit, any specific concerns, or questions you have..."
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">How did you hear about us?</label>
                  <select
                    name="referralSource"
                    value={formData.referralSource}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="">Select an option</option>
                    <option value="friend">Friend referral</option>
                    <option value="family">Family referral</option>
                    <option value="google">Google Search</option>
                    <option value="social">Social Media</option>
                    <option value="advertisement">Advertisement</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Name of friend referred</label>
                  <input
                    type="text"
                    name="referralName"
                    value={formData.referralName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    placeholder="Friend's name (if applicable)"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 hover:-translate-y-1 flex-1 text-white border-0 relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ background: `linear-gradient(135deg, #2B686C 0%, #F38821 100%)` }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300" style={{ background: 'rgba(255,255,255,0.3)' }}></div>
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    <span>Submitting...</span>
                  </div>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                    <span className="relative z-10">Submit Registration</span>
                  </>
                )}
              </Button>
              <Button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    country: 'Canada',
                    addressLine1: '',
                    addressLine2: '',
                    city: '',
                    province: '',
                    postalCode: '',
                    preferredDate: '',
                    message: '',
                    hasInsurance: '',
                    gender: '',
                    referralSource: '',
                    referralName: '',
                  });
                  setErrors({});
                }}
                className="px-8 py-4 rounded-xl font-bold text-lg border-2 border-gray-300 text-gray-700 bg-transparent hover:bg-gray-100 transition-all duration-300 hover:border-gray-400 hover:text-gray-900 hover:shadow-lg transform hover:scale-105 disabled:opacity-50"
              >
                Clear Form
              </Button>
            </div>

            <p className="text-gray-600 text-sm mt-6 text-center">
              <span className="text-red-400">*</span> indicates required fields
            </p>
          </form>
        </div>
      </section>

      {/* What to Expect Section with New Design */}
      <section className="py-6 px-6 bg-gradient-to-br from-slate-50 via-[#96BBBE]/5 to-slate-50 relative overflow-hidden">
        <div className="absolute top-20 left-1/2 w-96 h-96 -translate-x-1/2 bg-[#2B686C]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-[#F38821]/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2B686C]/10 border border-[#2B686C]/20 rounded-full backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4" style={{ color: '#2B686C' }} />
              <span className="font-medium text-sm" style={{ color: '#2B686C' }}>Our Process</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-3 drop-shadow-lg">
              What to Expect
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
              We have streamlined everything so you can relax and focus on your health. Here is how it works.
            </p>
          </div>

          {/* Benefits Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl p-8 border-2 transition-all duration-300 shadow-md hover:shadow-lg" style={{ backgroundColor: 'rgba(43, 104, 108, 0.08)', borderColor: '#2B686C' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(43, 104, 108, 0.15)' }}>
                  <Heart className="w-5 h-5" style={{ color: '#2B686C' }} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Why Register Online?</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: 'rgba(43, 104, 108, 0.15)' }}>
                    <CheckCircle className="w-3 h-3" style={{ color: '#2B686C' }} />
                  </div>
                  <span className="text-gray-800 text-sm">Save time at your appointment</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: 'rgba(43, 104, 108, 0.15)' }}>
                    <CheckCircle className="w-3 h-3" style={{ color: '#2B686C' }} />
                  </div>
                  <span className="text-gray-800 text-sm">Help us understand your needs better</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: 'rgba(43, 104, 108, 0.15)' }}>
                    <CheckCircle className="w-3 h-3" style={{ color: '#2B686C' }} />
                  </div>
                  <span className="text-gray-800 text-sm">Ensure we have all necessary information</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: 'rgba(43, 104, 108, 0.15)' }}>
                    <CheckCircle className="w-3 h-3" style={{ color: '#2B686C' }} />
                  </div>
                  <span className="text-gray-800 text-sm">Faster appointment confirmation</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border-2 border-gray-200 group">
              <img
                src="https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?w=600&h=500&fit=crop"
                alt="Dental Office Welcome"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border-2 border-gray-200 group">
              <img
                src="https://images.pexels.com/photos/3845808/pexels-photo-3845808.jpeg?w=600&h=500&fit=crop"
                alt="Modern Dental Clinic"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NewPatientForm;
