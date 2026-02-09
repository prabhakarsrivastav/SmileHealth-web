import { Helmet } from 'react-helmet';

interface SchemaMarkupProps {
    type: 'LocalBusiness' | 'Service' | 'FAQPage' | 'Organization' | 'BreadcrumbList' | 'ItemList';
    data?: any;
}

// Smile Health business information
const BUSINESS_INFO = {
    name: 'Smile Health Dental',
    description: 'Family and cosmetic dental clinic in Nepean, Ottawa providing general dentistry, kids dentistry, emergency dental care, cosmetic dentistry, restorative dentistry and Invisalign.',
    url: 'https://www.smilehealth.ca',
    logo: 'https://www.smilehealth.ca/logo.webp', // Ensure this path is correct or update if needed
    image: [
        'https://www.smilehealth.ca/clinic-image.webp', // Placeholder, update if real images available
        'https://www.smilehealth.ca/clinic-image-2.webp'
    ],
    telephone: '+1-613-225-0225',
    email: 'smilehealthdental@gmail.com',
    address: {
        streetAddress: '888 Meadowlands Drive',
        addressLocality: 'Ottawa',
        addressRegion: 'ON',
        postalCode: 'K2C 3R2',
        addressCountry: 'CA'
    },
    geo: {
        latitude: '45.353',
        longitude: '-75.741'
    },
    openingHours: [
        'Mo-Fr 09:00-18:00', // Adjust as per actual hours if different
        'Sa 09:00-14:00'
    ],
    priceRange: '$$',
    areaServed: ['Ottawa', 'Nepean'],
    sameAs: [
        "https://www.facebook.com/smilehealthdentalottawa",
        "https://www.instagram.com/smilehealthdentalottawa/",
        "https://www.linkedin.com/company/smile-health-dental/?originalSubdomain=ca",
        "https://smile-health-dental.localo.site/"
    ],
    founder: {
        name: "Dr. Avneet Dhaliwal"
    }
};

// LocalBusiness/Dentist Schema for Homepage
export const LocalBusinessSchema = () => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Dentist',
        '@id': 'https://www.smilehealth.ca/#dentist',
        name: BUSINESS_INFO.name,
        url: BUSINESS_INFO.url,
        description: BUSINESS_INFO.description,
        telephone: BUSINESS_INFO.telephone,
        email: BUSINESS_INFO.email,
        address: {
            '@type': 'PostalAddress',
            ...BUSINESS_INFO.address
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: BUSINESS_INFO.geo.latitude,
            longitude: BUSINESS_INFO.geo.longitude
        },
        priceRange: BUSINESS_INFO.priceRange,
        logo: BUSINESS_INFO.logo,
        image: BUSINESS_INFO.image,
        sameAs: BUSINESS_INFO.sameAs,
        founder: {
            '@type': 'Person',
            name: BUSINESS_INFO.founder.name
        },
        foundingLocation: {
            '@type': 'Place',
            address: {
                '@type': 'PostalAddress',
                ...BUSINESS_INFO.address
            }
        },
        areaServed: {
            '@type': 'City',
            name: 'Ottawa'
        }
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

// Service Schema for individual service pages
interface ServiceSchemaProps {
    serviceName: string;
    serviceDescription: string;
    serviceUrl: string;
    serviceType: string;
    areaServed?: string[];
}

export const ServiceSchema = ({ serviceName, serviceDescription, serviceUrl, serviceType, areaServed }: ServiceSchemaProps) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: serviceType,
        name: serviceName,
        description: serviceDescription,
        url: serviceUrl,
        provider: {
            '@type': 'Dentist',
            name: BUSINESS_INFO.name,
            url: BUSINESS_INFO.url,
            telephone: BUSINESS_INFO.telephone,
            address: {
                '@type': 'PostalAddress',
                ...BUSINESS_INFO.address
            }
        },
        areaServed: areaServed || BUSINESS_INFO.areaServed
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

// FAQ Schema for FAQ page
interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSchemaProps {
    faqs: FAQItem[];
}

export const FAQSchema = ({ faqs }: FAQSchemaProps) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

// Breadcrumb Schema for navigation
interface BreadcrumbItem {
    name: string;
    url: string;
}

interface BreadcrumbSchemaProps {
    items: BreadcrumbItem[];
}

export const BreadcrumbSchema = ({ items }: BreadcrumbSchemaProps) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url
        }))
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

// WebSite Schema for sitelinks search box
export const WebSiteSchema = () => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: BUSINESS_INFO.name,
        url: BUSINESS_INFO.url,
        potentialAction: {
            '@type': 'SearchAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: `${BUSINESS_INFO.url}/search?q={search_term_string}`
            },
            'query-input': 'required name=search_term_string'
        }
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

// ItemList Schema for Services
export const ServicesItemListSchema = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Dental Services",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "url": "https://www.smilehealth.ca/services/general-dentistry" },
            { "@type": "ListItem", "position": 2, "url": "https://www.smilehealth.ca/services/emergency-dentistry" },
            { "@type": "ListItem", "position": 3, "url": "https://www.smilehealth.ca/services/family-dentistry" },
            { "@type": "ListItem", "position": 4, "url": "https://www.smilehealth.ca/services/kids-dentistry" },
            { "@type": "ListItem", "position": 5, "url": "https://www.smilehealth.ca/services/cosmetic-dentistry" },
            { "@type": "ListItem", "position": 6, "url": "https://www.smilehealth.ca/services/clear-aligners" },
            { "@type": "ListItem", "position": 7, "url": "https://www.smilehealth.ca/services/dental-implants" }
        ]
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

export default {
    LocalBusinessSchema,
    ServiceSchema,
    FAQSchema,
    BreadcrumbSchema,
    WebSiteSchema,
    ServicesItemListSchema,
    BUSINESS_INFO
};
