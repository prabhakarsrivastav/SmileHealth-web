import { Sparkles, CheckCircle, Shield, Clock, Award, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const DentalBondingPage = () => {
  const brandBlue = '#5FC1D7';
  const brandOrange = '#62973C';

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-purple-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-purple-600 font-semibold mb-2">COSMETIC DENTISTRY</p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Dental Bonding
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Dr. Avneet Dhaliwal offers composite bonding to restore and enhance your smile. This minimally invasive procedure addresses chipped or cracked teeth, discolored teeth, and small gaps using light-cured composite resin.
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
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=500&h=400&fit=crop" 
                alt="Dental Bonding Procedure" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What is Dental Bonding */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Composite Bonding in Ottawa</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            A fast and reliable solution for common dental imperfections with natural-looking results
          </p>

          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=400&fit=crop" 
              alt="Dental Bonding Results" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4" style={{color: '#9333ea'}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Minimally Invasive</h3>
              <p className="text-gray-600">
                Light-cured composite resin restores tooth structure with minimal preparation required
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Clock className="w-12 h-12 mx-auto mb-4" style={{color: brandBlue}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">One Appointment</h3>
              <p className="text-gray-600">
                Typically requires only one visit - resume normal activities immediately
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
              <Award className="w-12 h-12 mx-auto mb-4" style={{color: brandOrange}} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Natural Look</h3>
              <p className="text-gray-600">
                Composite resin matches your tooth color perfectly for seamless results
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Can Bonding Fix */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Advantages of Dental Bonding</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Excellent versatility for tooth restoration with conservative treatment approach
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-purple-50 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What We Can Fix</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#9333ea'}} />
                  Chipped or cracked teeth
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#9333ea'}} />
                  Discolored teeth
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#9333ea'}} />
                  Small gaps between teeth
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#9333ea'}} />
                  Cavity tooth decay
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#9333ea'}} />
                  Minor cosmetic imperfections
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: '#9333ea'}} />
                  Teeth needing capping for protection
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Key Benefits</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Minimal tooth preparation required
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Preserves natural tooth structure
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Conservative treatment option
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Can serve as interim restoration
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Non-invasive procedure
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{color: brandBlue}} />
                  Comfortable experience
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Bonding Process */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">The Bonding Process</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Simple, painless procedure with stunning results
          </p>

          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=400&h=300&fit=crop" 
                alt="Dental Tools" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop" 
                alt="Dental Procedure" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: '#9333ea'}}>1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Preparation</h3>
              <p className="text-sm text-gray-600">
                Tooth surface is lightly etched and conditioning liquid applied
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: brandBlue}}>2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Color Match</h3>
              <p className="text-sm text-gray-600">
                Select composite resin shade that matches your natural teeth
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: brandOrange}}>3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Application</h3>
              <p className="text-sm text-gray-600">
                Resin is applied, molded, and smoothed to desired shape
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{backgroundColor: '#10b981'}}>4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Curing</h3>
              <p className="text-sm text-gray-600">
                UV light hardens material, then polished to shine
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Expectations */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">What to Expect During & After</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1609840114035-3c981407e31f?w=500&h=400&fit=crop" 
                alt="Composite Bonding Treatment" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: '#9333ea'}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">During Treatment</h3>
                <p className="text-gray-600">
                  Typically requires only one appointment. Dr. Dhaliwal ensures personalized care to achieve optimal results with minimal discomfort.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandBlue}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">After Treatment</h3>
                <p className="text-gray-600">
                  Resume normal activities immediately. The resin material is highly durable, allowing you to eat and drink as usual right away.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandOrange}}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Important Care Tips</h3>
                <p className="text-gray-600">
                  Avoid biting into hard foods with bonded teeth to maintain longevity. The material is durable but benefits from gentle care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Instructions */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Caring for Bonded Teeth</h2>
          
          <div className="mb-8 rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1606811951154-8dd0e29c1626?w=800&h=400&fit=crop" 
              alt="Dental Care" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: '#9333ea'}}>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Daily Care</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Brush twice daily with soft-bristled toothbrush</li>
                <li>• Floss daily around bonded teeth</li>
                <li>• Use non-abrasive toothpaste</li>
                <li>• Rinse with fluoride mouthwash</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandBlue}}>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Things to Avoid</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Biting fingernails or pens</li>
                <li>• Chewing ice or hard candy</li>
                <li>• Opening packages with teeth</li>
                <li>• Excessive coffee, tea, or red wine (can stain)</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderColor: brandOrange}}>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Regular Check-ups</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Visit every 6 months for professional cleaning</li>
                <li>• We'll check bonding integrity during exams</li>
                <li>• Touch-ups or repairs done as needed</li>
                <li>• Polishing keeps bonding looking new</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bonding vs Other Options */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Bonding vs. Other Options</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Understanding your cosmetic dentistry choices
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 border-2" style={{borderColor: '#9333ea'}}>
              <Shield className="w-10 h-10 mb-4" style={{color: '#9333ea'}} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Dental Bonding</h3>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>✓ Most affordable option</li>
                <li>✓ One visit completion</li>
                <li>✓ Minimal tooth alteration</li>
                <li>✓ Lasts 3-10 years</li>
                <li>✓ Easily repaired</li>
              </ul>
              <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Best for minor repairs</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <Heart className="w-10 h-10 mb-4" style={{color: brandBlue}} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Veneers</h3>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>✓ More durable</li>
                <li>✓ Stain resistant</li>
                <li>✓ Lasts 10-15 years</li>
                <li>✓ Higher cost</li>
                <li>✓ Requires tooth prep</li>
              </ul>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Best for full smile makeover</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <Award className="w-10 h-10 mb-4" style={{color: brandOrange}} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Crowns</h3>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>✓ Maximum durability</li>
                <li>✓ Full tooth coverage</li>
                <li>✓ Lasts 15-20 years</li>
                <li>✓ Most expensive</li>
                <li>✓ Multiple visits</li>
              </ul>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Best for damaged teeth</p>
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
              <h3 className="text-lg font-bold text-gray-900 mb-2">How long does composite bonding last?</h3>
              <p className="text-gray-600">
                With proper care, composite bonding typically lasts 3-10 years. Longevity depends on oral hygiene habits and avoiding hard foods with bonded teeth.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can bonding fix minor gaps between teeth?</h3>
              <p className="text-gray-600">
                Yes, composite bonding is excellent for closing small gaps between teeth. It provides a natural-looking solution without orthodontic treatment.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Is the bonding material stain-resistant?</h3>
              <p className="text-gray-600">
                The composite resin is relatively stain-resistant but can discolor over time from coffee, tea, or smoking. Regular cleanings help maintain appearance.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can bonding be used as a temporary solution?</h3>
              <p className="text-gray-600">
                Yes, bonding can serve as an interim restoration for patients considering veneers or crowns down the line, providing flexibility in treatment planning.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Is bonding right for me?</h3>
              <p className="text-gray-600">
                Bonding is ideal for minor cosmetic improvements and repairs. Dr. Dhaliwal will assess your needs and recommend the best treatment option during consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Visit Smile Health Dental for Quality Bonding</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Located at 888 Meadowlands Dr, Ottawa, ON. Dr. Dhaliwal is dedicated to helping patients enhance their smiles with safe, reliable, and aesthetically pleasing solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{backgroundColor: brandOrange, color: 'white'}}
            >
              Request an Appointment
            </Button>
            <Button 
              className="px-10 py-4 rounded-lg font-semibold text-lg border-2 border-white text-white hover:bg-white hover:text-purple-600 transition-all"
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

export default DentalBondingPage;
