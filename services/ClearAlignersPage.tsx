import { Smile, CheckCircle, Award, Shield, Heart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const ClearAlignersPage = () => {
  const brandBlue = '#5FC1D7';
  const brandOrange = '#62973C';

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-indigo-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-indigo-600 font-semibold mb-2">ORTHODONTIC TREATMENT</p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Straumann Clear Aligners
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We offer Straumann Clear Aligners as a discreet and comfortable solution for effective teeth straightening without the visibility of traditional braces. Custom-fitted and removable aligners that fit your lifestyle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                  style={{backgroundColor: brandOrange}}
                >
                  Free Smile Evaluation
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
                alt="Clear Aligners" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Get the Ideal Smile */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Get the Ideal Smile</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Stop worrying about your smile. We provide the best clear aligners in Ottawa.
          </p>

          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=400&fit=crop" 
              alt="Beautiful Smile" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Heart className="w-10 h-10 mx-auto mb-3" style={{color: '#6366f1'}} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Compassionate Care</h3>
              <p className="text-sm text-gray-600">Doctors who hear your needs</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Award className="w-10 h-10 mx-auto mb-3" style={{color: brandBlue}} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Modern Technology</h3>
              <p className="text-sm text-gray-600">Advanced office equipment</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Shield className="w-10 h-10 mx-auto mb-3" style={{color: brandOrange}} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Flexible Payment</h3>
              <p className="text-sm text-gray-600">Affordable payment plans</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Zap className="w-10 h-10 mx-auto mb-3" style={{color: '#10b981'}} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quick Service</h3>
              <p className="text-sm text-gray-600">Reduced wait times</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Invisalign */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Benefits of Invisalign</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            A convenient alternative to traditional braces with invisible aligners
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="bg-indigo-50 rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Virtually Invisible</h3>
                <p className="text-gray-600">
                  Clear aligners are virtually unnoticeable, appealing to those who prioritize aesthetics and comfort.
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Removable Design</h3>
                <p className="text-gray-600">
                  Eat, brush, and floss easily. Aligners are removable, minimizing risks of trapped food and plaque buildup.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Advanced Technology</h3>
                <p className="text-gray-600">
                  Designed using 3D computer technology, ensuring each set fits comfortably and guides teeth precisely.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Better Oral Hygiene</h3>
                <p className="text-gray-600">
                  Removable aligners support better oral hygiene compared to fixed braces.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1609840114035-3c981407e31f?w=500&h=500&fit=crop" 
                alt="Straumann Clear Aligners Treatment" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Importance of Clear Aligners */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">The Importance of Clear Aligners</h2>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-600 mb-6">
              Having straight teeth isn't just about looking good. It's about your health too. Crooked teeth can cause problems when chewing and even speaking. They can be harder to clean, which might lead to gum disease and cavities.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-indigo-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Health Benefits</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Easier to clean teeth</li>
                  <li>• Better chewing function</li>
                  <li>• Improved speech</li>
                  <li>• Reduced gum disease risk</li>
                  <li>• Fewer cavities</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Lifestyle Advantages</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Eat your choice of foods</li>
                  <li>• Brush teeth normally</li>
                  <li>• No metal brackets</li>
                  <li>• Comfortable fit</li>
                  <li>• Discreet appearance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Offerings */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Explore Our Offerings</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Comprehensive Invisalign services tailored to your needs
          </p>

          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop" 
                alt="Treatment Planning" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop" 
                alt="Progress Monitoring" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white font-bold text-lg" style={{backgroundColor: '#6366f1'}}>1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Personalized Treatment</h3>
              <p className="text-gray-600 mb-4">
                We design a plan specifically for you based on 3D pictures of your teeth. Your clear aligners will fit your mouth like a glove.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white font-bold text-lg" style={{backgroundColor: brandBlue}}>2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quick Start Program</h3>
              <p className="text-gray-600 mb-4">
                Receive your first set of aligners in just one week from your check-up. See results sooner.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white font-bold text-lg" style={{backgroundColor: brandOrange}}>3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Progress Check-ups</h3>
              <p className="text-gray-600 mb-4">
                We'll visit you every few weeks to ensure your teeth are moving according to plan. We'll correct any problems immediately.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white font-bold text-lg" style={{backgroundColor: '#10b981'}}>4</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">After-care Support</h3>
              <p className="text-gray-600 mb-4">
                Once you complete treatment, we give you retainers and maintenance to ensure your new smile remains flawless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Is Invisalign Right for You */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Is Invisalign Right for You?</h2>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-600 mb-6">
              Invisalign is effective for correcting various mild to moderate alignment issues. Dr. Dhaliwal provides an initial consultation to evaluate your suitability.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">What Invisalign Can Treat</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#6366f1'}} />
                    Gaps between teeth
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#6366f1'}} />
                    Mild crowding
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#6366f1'}} />
                    Minor bite discrepancies
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#6366f1'}} />
                    Mild to moderate misalignment
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Commitment Required</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                    Wear aligners 22 hours daily
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                    Change aligners every 2 weeks
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                    Regular check-up appointments
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                    Follow treatment plan consistently
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandOrange}}>
            <p className="text-gray-600">
              <strong>Note:</strong> Certain complex cases may require the expertise of an orthodontic specialist for more specialized treatment options.
            </p>
          </div>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">How to Get Started</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Starting Invisalign treatment with Dr. Dhaliwal is simple and straightforward
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: '#6366f1'}}>1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Digital Scan</h3>
              <p className="text-sm text-gray-600">
                Advanced imaging to design your custom treatment plan
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: brandBlue}}>2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Custom Aligners</h3>
              <p className="text-sm text-gray-600">
                Sequence of aligners designed to gradually correct alignment
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: brandOrange}}>3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Regular Updates</h3>
              <p className="text-sm text-gray-600">
                New aligners every two weeks for gradual adjustments
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: '#10b981'}}>4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Progress Monitoring</h3>
              <p className="text-sm text-gray-600">
                Follow-up appointments to ensure treatment stays on track
              </p>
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
              <h3 className="text-lg font-bold text-gray-900 mb-2">How long does Invisalign treatment take?</h3>
              <p className="text-gray-600">
                Treatment typically takes 12-18 months, depending on your specific alignment needs. Dr. Dhaliwal will provide a personalized timeline during consultation.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Are clear aligners painful?</h3>
              <p className="text-gray-600">
                You may feel slight pressure when starting new aligners, but it's not painful. This pressure indicates the aligners are working to move your teeth.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can I eat with aligners in?</h3>
              <p className="text-gray-600">
                No, you should remove aligners when eating or drinking anything other than water. This prevents damage and staining to the aligners.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How often do I need check-ups?</h3>
              <p className="text-gray-600">
                Typically every 4-6 weeks. These appointments ensure your treatment is progressing as planned and allow for any necessary adjustments.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Will I need retainers after treatment?</h3>
              <p className="text-gray-600">
                Yes, retainers are essential to maintain your new smile. We provide retainers and after-care support to ensure lasting results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-blue-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Start Your Journey Today</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Located at 888 Meadowlands Dr, Ottawa, ON. Wait no more for the smile you've been wanting. Visit Smile Health and get your free smile assessment. We're here to help you achieve it safely and comfortably with Invisalign.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{backgroundColor: brandOrange, color: 'white'}}
            >
              Free Smile Evaluation
            </Button>
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg border-2 border-white text-white hover:bg-white hover:text-indigo-600 transition-all"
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

export default ClearAlignersPage;
