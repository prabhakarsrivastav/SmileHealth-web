import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/black_whitelogo.webp";
import { debug } from "@/lib/debug";

const Footer = () => {
  debug.log('Footer', 'Component rendering');
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';

  return (
    <footer className="bg-gray-900 text-white border-t-2" style={{ borderColor: brandBlue }}>
      <div className="container mx-auto px-6 py-6">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Logo Column */}
          <div>
            <img src={logo} alt="Smile Health Dental" width={200} height={60} className="h-16 w-auto mb-4" />
            <div>
              <h4 className="font-bold text-base mb-3" style={{ color: brandOrange }}>Location</h4>
              <div className="rounded-lg overflow-hidden border-2 h-32 mb-3" style={{ borderColor: `${brandBlue}40` }}>
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2809.649917537857!2d-75.69876!3d45.27638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce0718cc6b59ff%3A0x123456789!2s888%20Meadowlands%20Dr%2C%20Ottawa!5e0!3m2!1sen!2sca!4v1234567890"
                ></iframe>
              </div>

            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-bold text-base mb-5" style={{ color: brandOrange }}>Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/" className="text-gray-400 hover:text-[#d89a79] transition-colors">Home</a></li>
              <li><a href="/blog" className="text-gray-400 hover:text-[#d89a79] transition-colors">Blog</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-[#d89a79] transition-colors">Contact</a></li>
              {/* <li><a href="/cdcp" className="text-gray-400 hover:text-[#d89a79] transition-colors">CDCP</a></li> */}
            </ul>

            <h4 className="font-bold text-base mb-3 mt-4" style={{ color: brandOrange }}>Testimonials</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/client-testimonials" className="text-gray-400 hover:text-[#d89a79] transition-colors">Client Testimonials</a></li>
              <li><a href="/employee-testimonials" className="text-gray-400 hover:text-[#d89a79] transition-colors">Employee Testimonials</a></li>
            </ul>
          </div>

          {/* About Us Column */}
          <div>
            <h4 className="font-bold text-base mb-5" style={{ color: brandOrange }}>About Us</h4>
            <ul className="space-y-2.5 text-sm mb-6">
              <li><a href="/about-clinic" className="text-gray-400 hover:text-[#d89a79] transition-colors">About the Clinic</a></li>
              <li><a href="/dr-avneet" className="text-gray-400 hover:text-[#d89a79] transition-colors">Dr. Avneet Dhaliwal</a></li>
              <li><a href="/technology" className="text-gray-400 hover:text-[#d89a79] transition-colors">Our Technology</a></li>
              {/* <li><a href="#" className="text-gray-400 hover:text-[#d89a79] transition-colors">Our Team</a></li> */}
            </ul>
            <h4 className="font-bold text-base mb-5" style={{ color: brandOrange }}>Contact</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-gray-500 mb-1">EMAIL</p>
                <a href="mailto:smilehealthdental@gmail.com" className="text-gray-300 hover:text-[#d89a79] transition-colors break-all">
                  smilehealthdental@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">PHONE</p>
                <a href="tel:6132250225" className="text-gray-300 hover:text-[#d89a79] transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" style={{ color: brandOrange }} />
                  613-225-0225
                </a>
              </div>
            </div>
          </div>

          {/* Services & Patient Resources Column */}
          <div>
            <h4 className="font-bold text-base mb-5" style={{ color: brandOrange }}>Services</h4>
            <ul className="space-y-2.5 text-sm mb-6">
              <li><a href="/services/family-dentistry" className="text-gray-400 hover:text-[#d89a79] transition-colors">General Dentistry</a></li>
              <li><a href="/services/dental-veneers" className="text-gray-400 hover:text-[#d89a79] transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="/services/dental-crowns" className="text-gray-400 hover:text-[#d89a79] transition-colors">Restorative Dentistry</a></li>
            </ul>
            <h4 className="font-bold text-base mb-5" style={{ color: brandOrange }}>Patient Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/new-patient-form" className="text-gray-400 hover:text-[#d89a79] transition-colors">New Patient Form</a></li>
              <li><a href="/insurances-financing" className="text-gray-400 hover:text-[#d89a79] transition-colors">Insurance & Financing</a></li>
              <li><a href="/cdcp" className="text-gray-400 hover:text-[#d89a79] transition-colors">CDCP</a></li>
            </ul>
          </div>

          {/* Hours & Location Column */}
          <div>
            <h4 className="font-bold text-base mb-2" style={{ color: brandOrange }}>Hours</h4>
            <ul className="space-y-0.5 text-sm mb-4">
              <li>
                <span className="text-gray-500">Tue-Thu:</span><span className="text-gray-300 ml-2">9am–5pm</span>
              </li>
              <li>
                <span className="text-gray-500">Fri-Sat:</span><span className="text-gray-300 ml-2">9am–3pm</span>
              </li>
              <li>
                <span className="text-gray-500">Sun-Mon:</span><span className="text-gray-300 ml-2">Closed</span>
              </li>
            </ul>

            <h4 className="font-bold text-base mb-2 mt-2" style={{ color: brandOrange }}>Policies</h4>
            <ul className="space-y-1 text-sm">
              <li><a href="/privacy-policy" className="text-gray-400 hover:text-[#d89a79] transition-colors">Privacy Policy</a></li>
              <li><a href="/" className="text-gray-400 hover:text-[#d89a79] transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-center items-center gap-3 text-sm">
            <p className="text-gray-500">&copy; 2025 Smile Health Dental. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a
                href="https://www.facebook.com/smilehealthdentalottawa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/smilehealthdentalottawa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/smile-health-dental/?originalSubdomain=ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
