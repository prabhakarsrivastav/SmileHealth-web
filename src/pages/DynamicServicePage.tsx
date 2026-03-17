import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navigation';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet';
import { ComponentRenderer } from '../components/ComponentRenderer';
import { api } from '@/lib/api';
import { styleToCSS } from '@/lib/componentStyles';
import { standardizePhoneNumbers } from '@/lib/utils';

interface ContentBlock {
    id: string;
    type: string;
    data: any;
    style?: {
        [key: string]: any;
    };
}

interface ServicePageData {
    title: string;
    slug: string;
    image: string;
    description: string;
    content: ContentBlock[];
    pageStyle?: {
        [key: string]: any;
    };
}

const DynamicServicePage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [page, setPage] = useState<ServicePageData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const { data, error } = await api
                    .from('service_pages')
                    .select('*')
                    .eq('slug', slug)
                    .eq('status', 'published')
                    .single();

                if (error || !data) {
                    console.error('Error fetching service page:', error);
                    navigate('/404');
                    return;
                }

                // Page loaded successfully
                setPage(standardizePhoneNumbers(data) as any);
            } catch (error) {
                console.error('Error fetching service page:', error);
                navigate('/404');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchPage();
        }
    }, [slug, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!page) return null;

    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>{page.title} | Bright Smile Dental</title>
                <meta name="description" content={page.description || `Learn more about ${page.title} at Bright Smile Dental.`} />
            </Helmet>

            <Navbar />
            
            <main className="pt-32 pb-16">
                {/* Content Section - render exactly like admin preview */}
                <div className="bg-background" style={styleToCSS(page.pageStyle || {})}>
                    {page.content && page.content.length > 0 ? (
                        page.content.map((component, index) => (
                            <ComponentRenderer key={`${component.id}-${index}`} component={component} />
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <h2 className="text-2xl font-semibold mb-4">{page.title}</h2>
                            <p className="text-muted-foreground">{page.description}</p>
                            <p className="text-sm text-muted-foreground mt-4">This page has no content yet. Add components in the editor.</p>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default DynamicServicePage;
