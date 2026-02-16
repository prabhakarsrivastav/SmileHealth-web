import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";

const PrivacyPolicy = () => {
    const brandBlue = '#2B686C';
    const brandOrange = '#F38821';

    return (
        <div className="min-h-screen">
            <Helmet>
                <title>Privacy Policy | Smile Health Dental | Ottawa</title>
                <meta name="description" content="Privacy Policy for Smile Health Dental. Learn how we collect, use, and protect your personal and medical information." />
            </Helmet>
            <AnnouncementBar />
            <Navigation />

            {/* Hero Section */}
            <section className="relative py-12 md:py-16 overflow-hidden" style={{ background: `linear-gradient(135deg, ${brandBlue} 0%, #1a4a4d 100%)` }}>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 rounded-full -ml-48 -mt-48" style={{ backgroundColor: '#ffffff' }}></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full -mr-48 -mb-48" style={{ backgroundColor: '#ffffff' }}></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
                            Privacy Policy
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Your privacy is important to us. This policy outlines how we handle your data.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 md:py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-8">

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>1. Introduction</h2>
                            <p className="text-gray-600 leading-relaxed">
                                At Smile Health Dental ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal and health information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our doctor and patient portal, or engage with our lead generation forms.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                By accessing or using our services, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>2. Information We Collect</h2>
                            <p className="text-gray-600 leading-relaxed">
                                We collect information that identifies, relates to, describes, references, is capable of being associated with, or could reasonably be linked, directly or indirectly, with a particular consumer or device.
                            </p>

                            <h3 className="text-xl font-semibold mt-4" style={{ color: brandOrange }}>Personal Information</h3>
                            <ul className="list-disc pl-6 space-y-2 text-gray-600">
                                <li><strong>Contact Data:</strong> Name, email address, phone number, and mailing address.</li>
                                <li><strong>Identity Data:</strong> Date of birth, gender, and government-issued identification (when required for treatment).</li>
                                <li><strong>Health Information:</strong> Medical history, dental records, insurance information, and treatment plans.</li>
                            </ul>

                            <h3 className="text-xl font-semibold mt-4" style={{ color: brandOrange }}>Usage & Technical Data</h3>
                            <ul className="list-disc pl-6 space-y-2 text-gray-600">
                                <li><strong>Log Data:</strong> IP address, browser type, operating system, referral URLs, access times, and pages viewed.</li>
                                <li><strong>Cookies:</strong> Data collected via cookies and similar technologies to enhance user experience and analyze website traffic.</li>
                            </ul>

                            <h3 className="text-xl font-semibold mt-4" style={{ color: brandOrange }}>Lead Generation Data</h3>
                            <p className="text-gray-600 leading-relaxed">
                                When you fill out forms on our website (e.g., appointment requests, new patient offers), we collect the specific information you provide to facilitate your request and communicate with you about our services.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>3. How We Use Your Information</h2>
                            <p className="text-gray-600 leading-relaxed">
                                We use the information we collect for the following purposes:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-600">
                                <li><strong>Providing Services:</strong> To schedule appointments, provide dental treatments, and manage your patient account.</li>
                                <li><strong>Communication:</strong> To send appointment reminders, respond to inquiries, and provide updates about our clinic.</li>
                                <li><strong>Marketing:</strong> With your consent, we may use your contact information to send you newsletters, promotional offers, and information about new services. You may opt-out of these communications at any time.</li>
                                <li><strong>Portal Functionality:</strong> To provide access to the doctor and patient portal, allowing for secure viewing of records and communication.</li>
                                <li><strong>Improvement:</strong> To analyze website usage and improve our services, content, and user experience.</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>4. Data Security</h2>
                            <p className="text-gray-600 leading-relaxed">
                                We implement industry-standard security measures to protect your personal and health information. Our patient portal uses encryption and secure authentication to safeguard your data. However, please be aware that no method of transmission over the internet or method of electronic storage is 100% secure.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>5. Disclosure of Your Information</h2>
                            <p className="text-gray-600 leading-relaxed">
                                We do not sell, trade, or otherwise transfer your personal information to outside parties except as described below:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-600">
                                <li><strong>Service Providers:</strong> We may share data with trusted third-party service providers who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential (e.g., practice management software, email services).</li>
                                <li><strong>Legal Compliance:</strong> We may release information when we believe release is appropriate to comply with the law, enforce our site policies, or protect ours or others' rights, property, or safety.</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>6. Third-Party Links</h2>
                            <p className="text-gray-600 leading-relaxed">
                                Our website may contain links to third-party websites. These sites have separate and independent privacy policies. We, therefore, have no responsibility or liability for the content and activities of these linked sites.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>7. Your Rights</h2>
                            <p className="text-gray-600 leading-relaxed">
                                You have the right to request access to, correction of, or deletion of your personal information. You may also opt-out of receiving marketing communications from us. To exercise these rights, please contact us using the information below.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold" style={{ color: brandBlue }}>8. Contact Us</h2>
                            <p className="text-gray-600 leading-relaxed">
                                If you have any questions about this Privacy Policy, please contact us at:
                            </p>
                            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                                <p className="font-bold text-lg mb-2">Smile Health Dental</p>
                                <p className="text-gray-600">888 Meadowlands Drive East, Unit 9</p>
                                <p className="text-gray-600">Ottawa, ON K2C 3R2</p>
                                <p className="text-gray-600 mt-2">
                                    <span className="font-semibold">Email:</span> smilehealthdental@gmail.com
                                </p>
                                <p className="text-gray-600">
                                    <span className="font-semibold">Phone:</span> 613-225-0225
                                </p>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-gray-100 text-sm text-gray-500">
                            <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default PrivacyPolicy;
