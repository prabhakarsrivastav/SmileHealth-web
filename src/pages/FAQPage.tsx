import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Helmet } from "react-helmet";
import { FAQSchema } from "@/components/SchemaMarkup";
import { Button } from "@/components/ui/button";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { Calendar, Phone } from "lucide-react";

const FAQPage = () => {
    const navigate = useNavigationWithLoading();
    const generalFaqs = [
        {
            question: "Do both Smile Health Dental Clinics offer emergency dentistry?",
            answer: "Yes. Both Smile Health Dental Clinic treats dental emergencies. We provide a guaranteed 24-hour emergency appointment for patients in pain."
        },
        {
            question: "Can I book an emergency appointment online?",
            answer: "Yes. Online booking is available, but calling provides the quickest response."
        },
        {
            question: "Do I need to be an existing patient?",
            answer: "No – we welcome patients of all ages for urgent or routine care."
        },
        {
            question: "How do I contact the clinic??",
            answer: "You can contact us by phone or through our online booking system, and our team will guide you to the fastest available appointment."
        },
        {
            question: "I haven’t been to a dentist in years – is that a problem?",
            answer: "Not at all. Our Smile Health Dental Clinics are judgment-free and committed to making every patient feel respected, comfortable, and supported the moment you walk in."
        },
        {
            question: "Do I need a referral for emergency dental treatment?",
            answer: "No. You can contact us directly."
        },
        {
            question: "Do you accept insurance?",
            answer: "Yes. We work with most insurance plans and can help you understand your coverage before treatment begins."
        },
        {
            question: "What types of sedation are available?",
            answer: "We offer nitrous oxide (laughing gas), oral sedation, and IV sedation at our clinic, and The Wand® computer-assisted anesthesia system is available at Long Lake Dental Clinic for a gentler, low-pain numbing experience."
        },
        {
            question: "How can cosmetic dentistry help improve the appearance of my smile?",
            answer: "Cosmetic dentistry is a type of dentistry that focuses on improving the appearance of your smile. If your teeth are broken, chipped, stained, worn, discoloured, or misaligned, cosmetic dentistry can give you a better smile. Whether you want teeth whitening, porcelain veneers, or are interested in dental implants, our dentists at Smile Health Dental Clinic will work with you to develop a treatment plan that fits your needs."
        },
        {
            question: "How often should I go to my dentist for a teeth cleaning?",
            answer: "A dental cleaning aids in the early detection of tooth decay and gum disease and is extremely important to the longevity of your teeth. Your dentist at Smile Health Dental Clinic and hygienist can determine how often you should visit the dentist for a teeth cleaning based on your specific needs."
        },
        {
            question: "What is sedation dentistry and do you offer it?",
            answer: "Yes! Our Smile Health Dental Clinic offers two sedation dentistry options to make your appointment more comfortable. Your sedation dentist can administer oral sedatives one hour before your dental appointment, which will make you feel more relaxed and calmer. If you take oral sedatives, you will be required to have a responsible adult accompany you to and from your appointment. We also administer nitrous oxide, known as “laughing gas,” for patients that prefer to go about their day immediately after their appointment with no after-effects."
        },
        {
            question: "Do you do wisdom tooth extractions?",
            answer: "Yes! Most wisdom tooth extractions can be done in our office. Very occasionally we may need to refer a patient to a specialist to extract wisdom teeth."
        },
        {
            question: "Where is your Smile Health Dental Clinic located?",
            answer: "Our Family Care Dental Clinic has two locations in Nanaimo, BC – Northfield Dental Clinic, at 2150 Bowen Rd Suite 4, and Long Lake Dental Clinic at 4890 Rutherford Rd #5A."
        },
        {
            question: "Can I bring my children to this clinic your Smile Health Dental Clinic?",
            answer: "Yes, we are a Family Dentistry Clinic! Our dentists at Smile Health Dental Clinic treat babies and children of all ages, from your child’s first visit to your teen’s routine checkup. At times it is necessary to refer a child to a specialist for treatment depending on age and/or the treatment needs. Book your dental appointment with our family dental care team today."
        },
        {
            question: "Can I have a one-visit root canal?",
            answer: "Yes! The vast majority of root canals we do involve only a single visit. Contact us to book an appointment with our root canal specialists at Smile Health Dental Clinic now."
        },
        {
            question: "I think I am having a dental emergency. What should I do?",
            answer: "At Smile Health Dental Clinic, we understand that dental emergencies can happen at any time. Our Smile Health Dental Clinic will make our best efforts to see dental emergencies on the same day. Although this cannot be guaranteed, we will see you to assess your dental emergencies as soon as we possibly can. Pain, swelling, bleeding, or redness may indicate a dental emergency."
        },
        {
            question: "Is there convenient parking?",
            answer: "Yes! There is ample parking at our Smile Health Dental Clinic right outside our door, which is free and convenient."
        },
        {
            question: "Which methods of payment does your Smile Health Dental Clinic accept?",
            answer: "Our dental specialists accept cash, cheque, VISA, Mastercard and AMEX. Have questions? Contact us today."
        }
    ];

    const cdcpFaqs = [
        {
            question: "What is the Canadian Dental Care Plan (CDCP)?",
            answer: "The Canadian Dental Care Plan (CDCP) is a government-proposed initiative aimed at providing dental care coverage to Canadians based on their income. While the plan is designed to increase accessibility to dental care, it has raised several concerns and complexities among dental professionals and patients alike."
        },
        {
            question: "How is the CDCP coverage determined?",
            answer: "CDCP coverage varies from 0% to 100% based on your most recent Income Tax return. In reality, many CDCP patients won’t have the full cost of their appointment covered. On average, the CDCP fees for the most frequently used procedure codes are set to cover approximately 0% to 80% of the provincial guide fees. Depending on your family’s income, you may need to pay a percentage of the cost. The federal government will cover only a portion of the CDCP fees, leaving you responsible for additional charges, known as co-payments. In addition to the co-payment requirements, many of the established fees covered by the federal government do not cover the full cost of treatment in a dental office. You will be responsible for paying the difference. Those who did not file an Income Tax return will be ineligible for coverage under this plan. For information on the Canadian Dental Care Plan (CDCP) dental procedure codes and pricing, please refer to the Fee Schedule from sunlife.ca."
        },
        {
            question: "What costs will I still be responsible for under the CDCP?",
            answer: "Patients will need to pay the difference between the BC Fee Guide and the CDCP Fee Guide. Additionally, certain common procedures may have significant limitations, and some services will require predetermination and may not be accessible until November 2024."
        },
        {
            question: "Why do I need to provide a credit card authorization for the CDCP?",
            answer: "A credit card authorization is necessary to cover potential clawbacks by the government. This means that if there are any discrepancies in coverage or payments, the government can retrieve the funds from the patient’s credit card."
        },
        {
            question: "Will most dentists accept the CDCP?",
            answer: "Currently, there is significant opposition among dentists regarding the CDCP in its current form. Many dentists are concerned about the administrative burden and financial implications, as the plan requires them to operate at a 20% discount despite high overhead costs. Adjustments to the plan are necessary to address these concerns."
        },
        {
            question: "Is the CDCP free for patients?",
            answer: "No, the CDCP is not free. Patients are still responsible for paying the difference between the BC Fee Guide and the CDCP Fee Guide, and for certain procedures that may not be fully covered."
        },
        {
            question: "Should I cancel my existing dental insurance plan in anticipation of the CDCP?",
            answer: "No, we advise against canceling your existing dental insurance plan. The CDCP has not yet been fully implemented, and there are still many uncertainties and potential limitations associated with the plan."
        },
        {
            question: "Where can I find more information about the CDCP?",
            answer: <>For more details, you can visit the Government of Canada website. Additionally, here is a published Op Ed that emphasizes the misconceptions and shortcomings of the plan by Joel Antel, President of the CDA.</>
        },
        {
            question: "How will Smile Health Dental Clinic keep patients updated about the CDCP?",
            answer: "As more information becomes available, we will continue to provide updates on our website. Our goal is to ensure our patients are well-informed and prepared for any changes that the CDCP may bring. By remaining transparent and keeping our patients informed, we are upholding the standards that we have worked so hard to develop with our community over the years. Politics has led to much confusion and misunderstanding regarding the facts of the plan. Despite what politicians are saying, the CDCP is not a standard dental plan. It is a subsidy program based on household incomes, with specific restrictions on procedures and fees. More efforts are needed to provide this clarity to patients. For this reason, Smile Health Dental Clinic is not accepting the Canadian Dental Care Plan (CDCP) at this time. If appropriate changes are made that will not decrease the quality of care that we value so much, we will be open to reconsidering accepting this plan, but significant changes must first be made. We, as care providers, will continue to offer caring and dedicated diagnosis and treatment to everyone, regardless of their insurance coverage. If you have any further questions or concerns, please contact our office."
        }
    ];

    // Combine all FAQs for schema (only include those with string answers)
    const allFaqs = [...generalFaqs, ...cdcpFaqs]
        .filter((faq): faq is { question: string; answer: string } => typeof faq.answer === 'string');

    return (
        <div className="min-h-screen bg-white">
            <Helmet>
                <title>Dental FAQs | Smile Health Dental Ottawa</title>
                <meta name="description" content="Find answers to common questions about dental services, insurance, and patient care at Smile Health Dental in Ottawa. We are here to help!" />
            </Helmet>
            <FAQSchema faqs={allFaqs} />

            <Navigation />

            <main className="pt-24 pb-16">
                {/* Header Section */}
                <section className="bg-[#2B686C] text-white py-20 px-4 mb-16">
                    <div className="container mx-auto text-center max-w-4xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
                        <p className="text-xl opacity-90 leading-relaxed">
                            Find answers to common questions about our services, policies, and dental care.
                        </p>
                    </div>
                </section>

                {/* General FAQs */}
                <section className="container mx-auto px-4 max-w-4xl mb-20 animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-[#2B686C] mb-8 border-b-2 border-[#F38821] inline-block pb-2">
                        General Questions
                    </h2>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <Accordion type="single" collapsible className="w-full">
                            {generalFaqs.map((faq, index) => (
                                <AccordionItem key={index} value={`general-${index}`} className="px-6 data-[state=open]:bg-gray-50/50">
                                    <AccordionTrigger className="text-left text-lg font-semibold text-gray-800 hover:text-[#F38821] py-5">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 text-base leading-relaxed pb-6">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </section>

                {/* CDCP FAQs */}
                <section className="container mx-auto px-4 max-w-4xl mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="bg-[#f8f9fa] rounded-3xl p-8 md:p-12 border border-gray-100">
                        <div className="mb-10 text-center">
                            <span className="bg-[#F38821]/10 text-[#F38821] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4 inline-block">
                                Important Information
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-[#2B686C] mb-6">
                                Canadian Dental Care Plan (CDCP)
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg max-w-2xl mx-auto">
                                At Smile Health Dental Clinic, we understand that many of our patients have questions and concerns about the proposed Canadian Dental Care Plan (CDCP). We want to provide you with information to help shed light on what the CDCP entails.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                            <Accordion type="single" collapsible className="w-full">
                                {cdcpFaqs.map((faq, index) => (
                                    <AccordionItem key={index} value={`cdcp-${index}`} className="px-6 data-[state=open]:bg-blue-50/30">
                                        <AccordionTrigger className="text-left text-lg font-semibold text-gray-800 hover:text-[#2B686C] py-5">
                                            {faq.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-gray-600 text-base leading-relaxed pb-6">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </div>
                </section>
            </main>

            {/* CTA Section */}
            <section className="py-20 px-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, #2B686C 0%, #0d4563 100%)` }}>
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: '#F38821' }}></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: 'white' }}></div>

                <div className="container mx-auto text-center relative z-10">
                    <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
                        Still Have Questions?
                    </h2>
                    <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                        We're here to help! Book an appointment today and discover why families in Ottawa trust Smile Health Dental.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            className="h-14 px-10 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transition-all text-white"
                            style={{ backgroundColor: '#F38821' }}
                            onClick={() => navigate('/#emergency-form')}
                        >
                            <Calendar className="w-5 h-5 mr-2" />
                            Book Appointment
                        </Button>
                        <Button
                            className="h-14 px-10 rounded-xl font-bold text-lg bg-white hover:bg-gray-100 shadow-2xl transition-all hover:scale-105"
                            style={{ color: '#2B686C' }}
                            onClick={() => window.location.href = 'tel:437-913-9288'}
                        >
                            <Phone className="w-5 h-5 mr-2" />
                            437-913-9288
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default FAQPage;
