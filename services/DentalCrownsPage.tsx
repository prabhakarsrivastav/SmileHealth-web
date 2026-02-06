import { useState, useEffect } from "react";
import { Crown, CheckCircle, Shield, Clock, Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface DentalCrownsPageData {
  hero: {
    badge: string;
    title: string;
    description: string;
    primaryButton: { text: string; style: string };
    secondaryButton: { text: string; style: string };
    image: string;
    imageAlt: string;
  };
  crownsInOttawa: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    features: Array<{
      icon: string;
      iconColor: string;
      title: string;
      description: string;
    }>;
  };
  whenYouNeedCrown: {
    title: string;
    subtitle: string;
    commonReasons: {
      title: string;
      items: string[];
    };
    keyBenefits: {
      title: string;
      items: string[];
    };
  };
  typesOfCrowns: {
    title: string;
    subtitle: string;
    images: Array<{ src: string; alt: string }>;
    crownTypes: Array<{
      icon: string;
      iconColor: string;
      title: string;
      description: string;
      features: string[];
    }>;
  };
  crownProcess: {
    title: string;
    subtitle: string;
    steps: Array<{
      number: number;
      numberColor: string;
      title: string;
      description: string;
    }>;
  };
  careAfterCrown: {
    title: string;
    image: string;
    imageAlt: string;
    careTips: Array<{
      title: string;
      description: string;
      borderColor: string;
    }>;
    patientImage: string;
    patientImageAlt: string;
  };
  crownsAndBridges: {
    title: string;
    description: string;
    comparison: Array<{
      title: string;
      description: string;
    }>;
  };
  faq: {
    title: string;
    questions: Array<{
      question: string;
      answer: string;
    }>;
  };
  cta: {
    title: string;
    subtitle: string;
    primaryButton: { text: string; style: string };
    secondaryButton: { text: string; style: string };
  };
}

const DentalCrownsPage = () => {
  const [pageData, setPageData] = useState<DentalCrownsPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const brandBlue = '#5FC1D7';
  const brandOrange = '#62973C';

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/dental-crowns');
        if (!response.ok) {
          throw new Error('Failed to fetch page data');
        }
        const data = await response.json();
        setPageData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown': return Crown;
      case 'CheckCircle': return CheckCircle;
      case 'Shield': return Shield;
      case 'Clock': return Clock;
      case 'Award': return Award;
      case 'Sparkles': return Sparkles;
      default: return Crown;
    }
  };

  const getIconColor = (color: string) => {
    switch (color) {
      case 'amber': return '#d97706';
      case 'blue': return brandBlue;
      case 'orange': return brandOrange;
      case 'gray': return '#6b7280';
      case 'green': return '#10b981';
      default: return brandBlue;
    }
  };

  const getBorderColor = (color: string) => {
    switch (color) {
      case 'amber': return '#d97706';
      case 'blue': return brandBlue;
      case 'orange': return brandOrange;
      default: return brandBlue;
    }
  };

  const getButtonStyle = (style: string) => {
    switch (style) {
      case 'orange':
        return { backgroundColor: brandOrange, color: 'white' };
      case 'blue-outline':
        return { borderColor: brandOrange, color: brandOrange };
      case 'white-on-amber':
        return { backgroundColor: 'white', color: '#d97706' };
      case 'white-outline':
        return { color: 'white', borderColor: 'white' };
      default:
        return {};
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !pageData) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error loading page data</p>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-amber-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-amber-600 font-semibold mb-2">{pageData.hero.badge}</p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                {pageData.hero.title}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {pageData.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                  style={getButtonStyle(pageData.hero.primaryButton.style)}
                >
                  {pageData.hero.primaryButton.text}
                </Button>
                <Button
                  className="px-8 py-3 rounded-lg font-semibold border-2 transition-all"
                  style={getButtonStyle(pageData.hero.secondaryButton.style)}
                  variant="outline"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = '#62973C';
                    (e.currentTarget as HTMLElement).style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = '';
                    (e.currentTarget as HTMLElement).style.color = '#62973C';
                  }}
                >
                  {pageData.hero.secondaryButton.text}
                </Button>
              </div>
            </div>
            <div className="text-center">
              <img
                src={pageData.hero.image}
                alt={pageData.hero.imageAlt}
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dental Crowns in Ottawa */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">{pageData.crownsInOttawa.title}</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            {pageData.crownsInOttawa.subtitle}
          </p>

          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img
              src={pageData.crownsInOttawa.image}
              alt={pageData.crownsInOttawa.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageData.crownsInOttawa.features.map((feature, index) => {
              const IconComponent = getIcon(feature.icon);
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all text-center">
                  <IconComponent className="w-12 h-12 mx-auto mb-4" style={{ color: getIconColor(feature.iconColor) }} />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* When You Need a Crown */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">{pageData.whenYouNeedCrown.title}</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            {pageData.whenYouNeedCrown.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-amber-50 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{pageData.whenYouNeedCrown.commonReasons.title}</h3>
              <ul className="space-y-3 text-gray-600">
                {pageData.whenYouNeedCrown.commonReasons.items.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: '#d97706' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{pageData.whenYouNeedCrown.keyBenefits.title}</h3>
              <ul className="space-y-3 text-gray-600">
                {pageData.whenYouNeedCrown.keyBenefits.items.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Dental Crowns */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">{pageData.typesOfCrowns.title}</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            {pageData.typesOfCrowns.subtitle}
          </p>

          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {pageData.typesOfCrowns.images.map((image, index) => (
              <div key={index} className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageData.typesOfCrowns.crownTypes.map((crownType, index) => {
              const IconComponent = getIcon(crownType.icon);
              return (
                <div key={index} className={`bg-white rounded-xl shadow-lg p-8 ${index === 1 ? 'border-2' : ''}`} style={index === 1 ? { borderColor: brandBlue } : {}}>
                  <IconComponent className="w-10 h-10 mb-4" style={{ color: getIconColor(crownType.iconColor) }} />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{crownType.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {crownType.description}
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {crownType.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Crown Process */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">{pageData.crownProcess.title}</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            {pageData.crownProcess.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pageData.crownProcess.steps.map((step, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg" style={{ backgroundColor: getIconColor(step.numberColor) }}>
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Care and Eating After Crown */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{pageData.careAfterCrown.title}</h2>

          <div className="mb-8 rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto">
            <img
              src={pageData.careAfterCrown.image}
              alt={pageData.careAfterCrown.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              {pageData.careAfterCrown.careTips.map((tip, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{ borderColor: getBorderColor(tip.borderColor) }}>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={pageData.careAfterCrown.patientImage}
                alt={pageData.careAfterCrown.patientImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Crowns vs Bridges */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">{pageData.crownsAndBridges.title}</h2>
          <div className="bg-gradient-to-r from-amber-50 to-blue-50 rounded-xl shadow-lg p-8">
            <p className="text-gray-600 text-center mb-6">
              {pageData.crownsAndBridges.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pageData.crownsAndBridges.comparison.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">{pageData.faq.title}</h2>

          <div className="space-y-6">
            {pageData.faq.questions.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-emerald-600 to-green-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">{pageData.cta.title}</h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            {pageData.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              style={getButtonStyle(pageData.cta.primaryButton.style)}
            >
              {pageData.cta.primaryButton.text}
            </Button>
            <Button
              className="px-10 py-4 rounded-lg font-semibold text-lg border-2 transition-all"
              style={getButtonStyle(pageData.cta.secondaryButton.style)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#62973C';
                (e.currentTarget as HTMLElement).style.color = 'white';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '';
                (e.currentTarget as HTMLElement).style.color = '#62973C';
              }}
            >
              {pageData.cta.secondaryButton.text}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DentalCrownsPage;
