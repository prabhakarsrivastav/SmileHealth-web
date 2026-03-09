import { Activity, CheckCircle, Shield, Clock, Award, Sparkles, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
// Placeholder images - replace with actual assets
import tmjConsultHero from "@/assets/service1/placeholder1.webp";
import tmjConsultSmile from "@/assets/service1/placeholder2.webp";
import tmjConsultTreatment from "@/assets/service1/placeholder3.webp";

const TMJConsultPage = () => {
  const brandBlue = '#5FC1D7';
  const brandOrange = '#F38821';

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-slate-50 via-blue-50/40 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-amber-600 font-semibold mb-2">RESTORATIVE DENTISTRY</p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                TMJ Consult in Ottawa
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                At Smile Health Dental in Ottawa, Dr. Avneet Dhaliwal offers comprehensive care for patients experiencing temporomandibular joint disorder (TMD), providing practical solutions to alleviate jaw pain, limited movement, and discomfort.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="teal"
                  className="px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                >
                  Request an Appointment
                </Button>
                <Button
                  className="px-8 py-3 rounded-lg font-semibold border-2 transition-all"
                  style={{ borderColor: brandBlue, color: brandBlue }}
                  variant="outline"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl max-w-2xl max-h-96 mx-auto">
              <img
                src={tmjConsultHero}
                alt="TMJ Consultation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TMJ Consult in Ottawa */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Understanding TMJ Disorders</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            TMJ disorders may develop from a variety of causes, such as inflammation of the joint, teeth grinding, stress, or injury. Dr. Dhaliwal uses a range of therapeutic techniques to address these issues.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Shield className="w-12 h-12 mx-auto mb-4" style={{ color: '#d97706' }} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pain Relief</h3>
              <p className="text-gray-600">
                Alleviate jaw pain and discomfort through targeted treatments
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Award className="w-12 h-12 mx-auto mb-4" style={{ color: brandBlue }} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Improved Function</h3>
              <p className="text-gray-600">
                Restore normal jaw movement and functionality
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4" style={{ color: brandOrange }} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Better Quality of Life</h3>
              <p className="text-gray-600">
                Enhanced ability to eat, speak, and perform daily activities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized TMJ Treatment Options */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Personalized TMJ Treatment Options</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Smile Health Dental offers personalized TMJ treatment options designed to address each patient's unique symptoms and diagnosis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-blue-50 rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Non-Invasive Treatments</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                  Custom-made occlusal splints
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                  Physical therapy exercises
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                  Stress management techniques
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                  Posture correction guidance
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lifestyle Support</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandOrange }} />
                  Patient education on TMJ health
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandOrange }} />
                  Relaxation techniques
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandOrange }} />
                  Sleep quality improvement
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandOrange }} />
                  Dietary recommendations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Seeking TMJ Treatment */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Benefits of Seeking TMJ Treatment</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Prompt treatment for TMJ disorders reduces pain and improves overall jaw functionality and quality of life.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold" style={{ color: brandBlue }}>Pain</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Reduced Pain</h3>
              <p className="text-gray-600 text-sm">Significant decrease in jaw pain and discomfort</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold" style={{ color: brandOrange }}>Function</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Better Function</h3>
              <p className="text-gray-600 text-sm">Improved ability to chew, speak, and yawn</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold" style={{ color: '#10b981' }}>Sleep</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Better Sleep</h3>
              <p className="text-gray-600 text-sm">Reduced nighttime grinding and improved rest</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold" style={{ color: '#8b5cf6' }}>Quality</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quality of Life</h3>
              <p className="text-gray-600 text-sm">Enhanced daily comfort and well-being</p>
            </div>
          </div>
        </div>
      </section>

      {/* TMJ Treatment Approach */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Our TMJ Treatment Approach</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            For individuals seeking a TMJ Consult in Ottawa, Smile Health Dental provides a compassionate and professional environment where patient comfort and personalized care are the priorities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all">
              <Activity className="w-12 h-12 mx-auto mb-4" style={{ color: brandBlue }} />
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Comprehensive Assessment</h3>
              <p className="text-gray-600">
                Thorough evaluation of your TMJ symptoms, medical history, and lifestyle factors to determine the best treatment approach.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all">
              <Clock className="w-12 h-12 mx-auto mb-4" style={{ color: brandOrange }} />
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Conservative Care First</h3>
              <p className="text-gray-600">
                Starting with non-invasive treatments and lifestyle modifications before considering more advanced interventions.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all">
              <Shield className="w-12 h-12 mx-auto mb-4" style={{ color: '#10b981' }} />
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Long-Term Management</h3>
              <p className="text-gray-600">
                Focus on sustainable solutions and patient education to prevent symptom recurrence and maintain joint health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Common questions about TMJ treatment answered by Dr. Avneet Dhaliwal
          </p>

          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">What causes temporomandibular joint disorder?</h3>
              <p className="text-gray-600">
                TMJ disorders can be caused by various factors including teeth grinding or clenching, stress, injury to the jaw, arthritis, or misalignment of the teeth or jaw. Each patient's situation is unique and requires individual assessment.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How long does TMJ treatment take?</h3>
              <p className="text-gray-600">
                Treatment duration varies depending on the severity of symptoms and individual response to therapy. Many patients experience significant improvement within a few weeks to months with consistent treatment and lifestyle modifications.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Can TMJ disorders affect sleep?</h3>
              <p className="text-gray-600">
                Yes, TMJ disorders can significantly impact sleep quality. Nighttime teeth grinding (bruxism) associated with TMJ can cause disrupted sleep patterns, morning headaches, and daytime fatigue. Treatment often includes addressing sleep-related habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-slate-700 via-blue-700 to-sky-700">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Visit Our Dental Office in Nepean</h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            At Smile Health Dental, conveniently located at 888 Meadowlands Dr, Ottawa, ON K2C 3R2, Dr. Dhaliwal and her team are committed to assisting patients in managing TMJ discomfort through tailored and efficient care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-white mb-4">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">613-225-0225</span>
            </div>
            <div className="flex items-center gap-2 text-white mb-4">
              <MapPin className="w-5 h-5" />
              <span>888 Meadowlands Dr, Ottawa, ON K2C 3R2</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{ backgroundColor: 'white', color: '#d97706' }}
            >
              Schedule a Consultation
            </Button>
            <Button
              className="px-10 py-4 rounded-lg font-semibold text-lg border-2 border-white text-white hover:bg-white transition-all"
              style={{ color: 'white' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#d97706'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TMJConsultPage;
