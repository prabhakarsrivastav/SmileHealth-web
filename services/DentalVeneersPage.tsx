import { Sparkles, CheckCircle, Award, Shield, Heart, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const DentalVeneersPage = () => {
  const brandBlue = '#5FC1D7';
  const brandOrange = '#62973C';

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-pink-600 font-semibold mb-2">COSMETIC DENTISTRY</p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Dental Veneers
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Dr. Avneet Dhaliwal offers custom-designed dental veneers to enhance your smile's appearance. Address discoloration, minor misalignments, or gaps with durable, natural-looking veneers.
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
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=500&h=400&fit=crop" 
                alt="Dental Veneers" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dental Veneers in Ottawa */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Dental Veneers in Ottawa</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Transform your smile with meticulously crafted veneers that fit seamlessly
          </p>

          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=400&fit=crop" 
              alt="Beautiful Smile" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4" style={{color: '#ec4899'}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Natural-Looking</h3>
              <p className="text-gray-600">
                Made from durable materials that offer a natural-looking improvement
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Award className="w-12 h-12 mx-auto mb-4" style={{color: brandBlue}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom-Designed</h3>
              <p className="text-gray-600">
                Meticulously crafted to fit seamlessly with the rest of your smile
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Shield className="w-12 h-12 mx-auto mb-4" style={{color: brandOrange}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Functional Solution</h3>
              <p className="text-gray-600">
                Provides both functional and visually pleasing results
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Veneers */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Types of Veneers</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Personalized options to suit your needs and budget
          </p>

          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1609840114035-3c981407e31f?w=400&h=300&fit=crop" 
                alt="Porcelain Veneers" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop" 
                alt="Veneer Application" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <Heart className="w-10 h-10 mb-4" style={{color: '#ec4899'}} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Composite Veneers</h3>
              <p className="text-gray-600 mb-4 text-sm">
                An economical option providing aesthetic benefits with less enamel removal
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ More affordable</li>
                <li>✓ Conservative choice</li>
                <li>✓ Less tooth preparation</li>
                <li>✓ Quick application</li>
                <li>✓ Easily repaired</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border-2" style={{borderColor: brandBlue}}>
              <Award className="w-10 h-10 mb-4" style={{color: brandBlue}} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Porcelain Veneers</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Known for durability and natural appearance, ideal for long-lasting enhancement
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Highly durable</li>
                <li>✓ Natural appearance</li>
                <li>✓ Stain resistant</li>
                <li>✓ Long-lasting</li>
                <li>✓ Premium quality</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <Sparkles className="w-10 h-10 mb-4" style={{color: brandOrange}} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Lumineers</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Ultra-thin veneers requiring minimal to no natural tooth preparation
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Minimally invasive</li>
                <li>✓ Ultra-thin design</li>
                <li>✓ No tooth removal</li>
                <li>✓ Reversible option</li>
                <li>✓ Quick procedure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Veneers */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Benefits of Veneers</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Achieving an enhanced smile with long-term results
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What Veneers Can Fix</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#ec4899'}} />
                  Discoloration and staining
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#ec4899'}} />
                  Minor misalignments
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#ec4899'}} />
                  Gaps between teeth
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#ec4899'}} />
                  Chipped or cracked teeth
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#ec4899'}} />
                  Uneven tooth shape
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#ec4899'}} />
                  Worn-down teeth
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Advantages</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Durable and stain-resistant
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Natural appearance
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Custom-made to blend perfectly
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Preserves beauty over time
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Smooth, natural finish
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Boosts confidence
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Veneer Process */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">The Veneer Process</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Comprehensive consultation ensuring custom-made veneers
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: '#ec4899'}}>1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Consultation</h3>
              <p className="text-sm text-gray-600">
                Comprehensive evaluation to determine best veneer type for your needs
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: brandBlue}}>2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Preparation</h3>
              <p className="text-sm text-gray-600">
                Tooth shaping and impressions taken for custom veneer creation
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: brandOrange}}>3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fabrication</h3>
              <p className="text-sm text-gray-600">
                Custom veneers crafted to blend perfectly with natural teeth
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: '#10b981'}}>4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Bonding</h3>
              <p className="text-sm text-gray-600">
                Veneers bonded and polished for smooth, natural finish
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Long-Lasting Results */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Long-Lasting Aesthetics & Functionality</h2>

          <div className="mb-8 rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=400&fit=crop" 
              alt="Veneer Results" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: '#ec4899'}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Confidence Boost</h3>
                <p className="text-gray-600">
                  Patients with veneers experience a boost in confidence and improved self-esteem
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandBlue}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Unaffected Function</h3>
                <p className="text-gray-600">
                  Dental function such as biting and chewing remains completely unaffected
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandOrange}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Lasting Results</h3>
                <p className="text-gray-600">
                  With proper care and routine dental visits, veneers can last many years
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=500&h=500&fit=crop" 
                alt="Happy Patient" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Care & Maintenance */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Caring for Your Veneers</h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-blue-50 rounded-xl shadow-lg p-8">
            <p className="text-gray-600 mb-6">
              Dr. Dhaliwal focuses on delivering veneers that meet the highest standards of aesthetics and functionality. Proper care ensures your veneers remain beautiful for years.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Daily Care</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Brush twice daily with non-abrasive toothpaste</li>
                  <li>• Floss daily around veneers</li>
                  <li>• Use soft-bristled toothbrush</li>
                  <li>• Avoid biting hard objects</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Regular Visits</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Routine dental check-ups every 6 months</li>
                  <li>• Professional cleanings</li>
                  <li>• Monitor veneer condition</li>
                  <li>• Address any concerns promptly</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Common Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How long do veneers last?</h3>
              <p className="text-gray-600">
                Porcelain veneers typically last 10-15 years with proper care. Composite veneers last 5-7 years. Regular dental visits help maximize their lifespan.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Are veneers reversible?</h3>
              <p className="text-gray-600">
                Traditional veneers require enamel removal and are not reversible. However, Lumineers are minimally invasive and can be reversible in some cases.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Do veneers stain?</h3>
              <p className="text-gray-600">
                Porcelain veneers are highly stain-resistant. Composite veneers may stain over time but can be polished during regular dental visits.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Will veneers look natural?</h3>
              <p className="text-gray-600">
                Yes, Dr. Dhaliwal custom-designs each veneer to blend perfectly with your natural teeth, ensuring a seamless and natural appearance.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can I get veneers on just a few teeth?</h3>
              <p className="text-gray-600">
                Absolutely. Whether you want a subtle enhancement or complete transformation, veneers can be placed on one tooth or multiple teeth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Explore Veneer Options in Nepean</h2>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Located at 888 Meadowlands Dr, Ottawa, ON. Smile Health Dental provides a range of veneer options to help you achieve the smile you've always wanted. Dr. Dhaliwal and her team are dedicated to providing tailored solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{backgroundColor: 'white', color: '#ec4899'}}
            >
              Request an Appointment
            </Button>
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg border-2 border-white text-white hover:bg-white transition-all"
              onMouseEnter={(e) => e.currentTarget.style.color = '#ec4899'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
            >
              Contact Us Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DentalVeneersPage;
