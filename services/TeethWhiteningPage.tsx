import { Sparkles, CheckCircle, Zap, Clock, Award, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import teethWhiteningHero from "@/assets/service1/Gemini_Generated_Image_vbt8swvbt8swvbt8.png";
import teethWhiteningSmile from "@/assets/service1/Gemini_Generated_Image_vbt8swvbt8swvbt8 (1).png";
import teethWhiteningTreatment from "@/assets/service1/Gemini_Generated_Image_vbt8swvbt8swvbt8 (2).png";
import teethWhiteningIcon1 from "@/assets/service1/Gemini_Generated_Image_vbt8swvbt8swvbt8 (3).png";
import teethWhiteningIcon2 from "@/assets/service1/Gemini_Generated_Image_vbt8swvbt8swvbt8 (4).png";
import teethWhiteningIcon3 from "@/assets/service1/Gemini_Generated_Image_vbt8swvbt8swvbt8 (5).png";

const TeethWhiteningPage = () => {
  const brandBlue = '#5FC1D7';
  const brandOrange = '#62973C';

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-sky-50 via-blue-50/30 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-600 font-semibold mb-2">COSMETIC DENTISTRY</p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Teeth Whitening
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Dr. Avneet Dhaliwal offers customized teeth whitening treatments designed to safely and effectively brighten your smile. Address stains from lifestyle habits, aging, and dietary factors.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                  style={{backgroundColor: brandOrange}}
                >
                  Request an Appointment
                </Button>
                <Button 
                  className="px-8 py-3 rounded-lg font-semibold border-2 transition-all"
                  style={{borderColor: brandBlue, color: brandBlue}}
                  variant="outline"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl max-w-2xl max-h-96 mx-auto">
              <img 
                src={teethWhiteningHero} 
                alt="Teeth Whitening" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Teeth Whitening in Ottawa */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Teeth Whitening in Ottawa</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Professional in-office and at-home solutions tailored to your specific needs
          </p>

          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img 
              src={teethWhiteningSmile} 
              alt="Bright Smile" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4" style={{color: brandBlue}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Safe & Effective</h3>
              <p className="text-gray-600">
                Professional treatments remove discoloration and restore vibrancy safely
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Award className="w-12 h-12 mx-auto mb-4" style={{color: brandOrange}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Customized Treatment</h3>
              <p className="text-gray-600">
                Personalized to your enamel's sensitivity and desired shade
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Shield className="w-12 h-12 mx-auto mb-4" style={{color: '#10b981'}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dental Supervision</h3>
              <p className="text-gray-600">
                Safe, effective whitening with reduced risk of side effects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Whitening Options */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Effective Whitening Options</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Find the approach that aligns with your lifestyle and objectives
          </p>

          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src={teethWhiteningTreatment} 
                alt="In-Office Whitening" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src={teethWhiteningIcon1} 
                alt="Whitening Treatment" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-blue-50 rounded-xl shadow-lg p-8 border-2" style={{borderColor: brandBlue}}>
              <Zap className="w-10 h-10 mb-4" style={{color: brandBlue}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Zoom Whitening (In-Office)</h3>
              <p className="text-gray-600 mb-4">
                Ideal for immediate, powerful results in one session
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Specialized hydrogen peroxide gel</li>
                <li>✓ Light activation technology</li>
                <li>✓ Lifts stains in one session</li>
                <li>✓ Immediate results</li>
                <li>✓ Professional supervision</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl shadow-lg p-8">
              <Clock className="w-10 h-10 mb-4" style={{color: brandOrange}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Take-Home Options</h3>
              <p className="text-gray-600 mb-4">
                Gradual approach with effective results over a few weeks
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Teeth whitening strips</li>
                <li>✓ Custom trays available</li>
                <li>✓ Flexible schedule</li>
                <li>✓ Gradual whitening</li>
                <li>✓ Convenient at-home use</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Technology */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Advanced Whitening Technology</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Comfortable, lasting results with laser dentistry techniques
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandBlue}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Laser-Assisted Whitening</h3>
                <p className="text-gray-600">
                  Enhances precision and minimizes common side effects like tooth sensitivity
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandOrange}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Treatment</h3>
                <p className="text-gray-600">
                  Laser activation shortens treatment time and limits exposure of whitening agents
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: '#10b981'}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Excellent Results</h3>
                <p className="text-gray-600">
                  Advanced technology delivers whitening while maintaining tooth integrity
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={teethWhiteningIcon2} 
                alt="Laser Whitening" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Professional vs Store-Bought */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Professional vs Store-Bought</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Benefits beyond what over-the-counter products can achieve
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-green-50 rounded-xl shadow-lg p-8 border-2" style={{borderColor: '#10b981'}}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional Whitening</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#10b981'}} />
                  Higher-quality materials
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#10b981'}} />
                  More noticeable difference
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#10b981'}} />
                  Fewer sessions needed
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#10b981'}} />
                  Personalized to sensitivity
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#10b981'}} />
                  Dental supervision
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#10b981'}} />
                  Reduced side effects
                </li>
              </ul>
            </div>

            <div className="bg-red-50 rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Store-Bought Options</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  Lower-quality materials
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  Less noticeable results
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  Many sessions required
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  One-size-fits-all approach
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  No professional guidance
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500">✗</span>
                  Higher risk of sensitivity
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results Duration */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">How Long Do Results Last?</h2>
          
          <div className="mb-8 rounded-2xl overflow-hidden shadow-xl">
            <img 
              src={teethWhiteningIcon3} 
              alt="Lasting Results" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-lg text-gray-600 mb-6">
              With optimal oral hygiene, professional teeth whitening results can be maintained for up to a year or longer.
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Maintain Your Results</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Limit coffee, tea, and wine consumption</li>
                  <li>• Brush twice daily with whitening toothpaste</li>
                  <li>• Regular dental cleanings every 6 months</li>
                  <li>• Avoid tobacco products</li>
                  <li>• Use a straw for staining beverages</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Touch-Up Options</h3>
                <p className="text-gray-600">
                  At Smile Health Dental, we can discuss maintenance options, including occasional touch-ups, to keep your smile bright over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Common Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Is teeth whitening safe?</h3>
              <p className="text-gray-600">
                Yes, professional teeth whitening is safe when supervised by Dr. Dhaliwal. We use advanced technology to protect your enamel and minimize sensitivity.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Will whitening cause sensitivity?</h3>
              <p className="text-gray-600">
                Some patients experience mild sensitivity, but our laser-assisted whitening minimizes this. We personalize treatment to your enamel's sensitivity level.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How white will my teeth get?</h3>
              <p className="text-gray-600">
                Results vary by individual, but most patients see teeth 3-8 shades whiter. Dr. Dhaliwal will discuss realistic expectations during your consultation.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How long does Zoom whitening take?</h3>
              <p className="text-gray-600">
                In-office Zoom whitening typically takes about 60-90 minutes for a complete treatment, delivering immediate results in one session.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can I whiten if I have crowns or veneers?</h3>
              <p className="text-gray-600">
                Whitening only affects natural teeth. If you have restorations, Dr. Dhaliwal will discuss options to ensure a uniform, beautiful smile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-sky-700 via-blue-700 to-cyan-700">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Request Your Whitening Consultation</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Located at 888 Meadowlands Dr, Ottawa, ON. Smile Health Dental is your local choice for professional teeth whitening. Dr. Dhaliwal and her team are here to help you discover which whitening solution best suits your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{backgroundColor: brandOrange, color: 'white'}}
            >
              Request an Appointment
            </Button>
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-all"
            >
              Call Us Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TeethWhiteningPage;
