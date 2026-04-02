import { Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const InsuranceSection = ({ data }: { data?: any }) => {
  const subtitle = data?.subtitle || "Coverage & Billing";
  const title = data?.title || "Comprehensive Insurance Support";
  const description = data?.description || "We understand that navigating dental insurance can be complex. Our team is here to help you maximize your benefits and handle all technical aspects of billing.";
  
  const checkpoints = (data?.checkpoints && data.checkpoints.length > 0) ? data.checkpoints : [
    "Direct Billing Accepted",
    "Most Major Plans Covered",
    "Pre-treatment Estimates",
    "In-house Financing Plans"
  ];

  const cardTitle = data?.cardTitle || "Worry-Free Billing";
  const cardDescription = data?.cardDescription || "We work closely with your insurance provider to ensure that your claims are processed accurately and efficiently, so you can focus on your oral health.";
  const cardStats = (data?.cardStats && data.cardStats.length > 0) ? data.cardStats : [
    { label: "Direct Billing", value: "ENABLED" },
    { label: "Pre-Authorization", value: "FAST TRACK" }
  ];

  const brandBlue = 'var(--primary-brand, #2B686C)';
  const brandOrange = 'var(--secondary-brand, #F38821)';

  return (
    <section id="insurance-info" className="py-12 sm:py-16 lg:py-20 overflow-hidden" style={{background: 'linear-gradient(135deg, rgba(255, 244, 230, 0.4) 0%, rgba(240, 249, 255, 0.5) 100%)'}}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side: Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100">
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: brandOrange }}>{subtitle}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                {title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {description}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {checkpoints.map((item: string, i: number) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Button 
                  className="text-white px-8 py-6 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                  style={{ backgroundColor: brandBlue }}
                  onClick={() => window.location.href = '/#emergency-form'}
                >
                  Verify Your Coverage
                </Button>
              </div>
            </div>

            {/* Right side: Visual Card */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-orange-100/50 to-blue-100/50 rounded-3xl blur-3xl opacity-50"></div>
              <div className="relative bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-gray-100">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ backgroundColor: brandOrange }}>
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{cardTitle}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {cardDescription}
                </p>
                <div className="space-y-4">
                  {cardStats.map((stat: any, i: number) => (
                    <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <span className="font-semibold text-gray-700 text-sm">{stat.label}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${i === 0 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceSection;
