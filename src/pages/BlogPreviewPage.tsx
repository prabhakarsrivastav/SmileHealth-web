import { Calendar, User, Share2, ArrowLeft, Clock, Tag } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { BACKEND_URL } from "@/lib/utils";

interface Section {
  id: string;
  type: string;
  title?: string;
  content?: string;
  images?: Array<{
    url: string;
    alt: string;
    caption?: string;
    style: string;
    position: string;
  }>;
  styles?: {
    backgroundColor?: string;
    textColor?: string;
    textAlign?: string;
    padding?: string;
    margin?: string;
    fontSize?: string;
  };
  metadata?: any;
  order: number;
  visible: boolean;
}

interface Blog {
  _id: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content?: string;
  richTextContent?: string; // For backward compatibility
  author: string;
  category: string;
  tags: string[];
  published: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  readTime?: number;
  seo?: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    canonicalUrl: string;
  };
  sections: Section[];
}

const renderSection = (section: Section) => {
  const style = {
    backgroundColor: section.styles?.backgroundColor,
    color: section.styles?.textColor,
    textAlign: section.styles?.textAlign as any,
    padding: section.styles?.padding,
    margin: section.styles?.margin,
    fontSize: section.styles?.fontSize,
  };

  switch (section.type) {
    case 'hero':
      return (
        <div key={section.id} className="relative h-96 mb-8 rounded-lg overflow-hidden" style={style}>
          {section.images && section.images[0] && (
            <img
              src={section.images[0].url}
              alt={section.images[0].alt}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white">
              {section.title && <h1 className="text-4xl font-bold mb-4">{section.title}</h1>}
              {section.content && <p className="text-xl">{section.content}</p>}
            </div>
          </div>
        </div>
      );

    case 'text':
      return (
        <div key={section.id} className="mb-8" style={style}>
          {section.title && <h2 className="text-2xl font-bold mb-4">{section.title}</h2>}
          {section.content && (
            <div
              className="prose max-w-none text-lg text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: section.content }}
            />
          )}
        </div>
      );

    case 'image':
      return (
        <div key={section.id} className="mb-8" style={style}>
          {section.images && section.images[0] && (
            <div className="text-center">
              <img
                src={section.images[0].url}
                alt={section.images[0].alt}
                className="max-w-full h-auto rounded-lg shadow-lg mx-auto"
              />
              {section.images[0].caption && (
                <p className="text-sm text-gray-600 mt-2 italic">{section.images[0].caption}</p>
              )}
            </div>
          )}
        </div>
      );

    case 'gallery':
      return (
        <div key={section.id} className="mb-8" style={style}>
          {section.title && <h2 className="text-2xl font-bold mb-4">{section.title}</h2>}
          {section.images && section.images.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.images.map((image, index) => (
                <div key={index} className="text-center">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                  {image.caption && (
                    <p className="text-sm text-gray-600 mt-2 italic">{image.caption}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case 'quote':
      return (
        <div key={section.id} className="mb-8" style={style}>
          <blockquote className="text-xl italic text-center border-l-4 pl-6 py-4 rounded-r-lg" style={{ borderColor: '#F38821', backgroundColor: 'rgba(243, 136, 33, 0.1)' }}>
            {section.content && <p>"{section.content}"</p>}
            {section.title && <cite className="block mt-2 text-gray-600">— {section.title}</cite>}
          </blockquote>
        </div>
      );

    case 'video':
      return (
        <div key={section.id} className="mb-8" style={style}>
          {section.title && <h2 className="text-2xl font-bold mb-4">{section.title}</h2>}
          {section.content && (
            <div className="aspect-video">
              <iframe
                src={section.content}
                className="w-full h-full rounded-lg shadow-lg"
                allowFullScreen
                title={section.title || "Video content"}
              />
            </div>
          )}
        </div>
      );

    case 'cta':
      return (
        <div key={section.id} className="mb-8" style={style}>
          <div className="text-white p-8 rounded-lg text-center shadow-lg" style={{ backgroundColor: '#2B686C' }}>
            {section.title && <h2 className="text-2xl font-bold mb-4">{section.title}</h2>}
            {section.content && <p className="text-lg mb-6">{section.content}</p>}
            {section.metadata?.buttonText && section.metadata?.buttonUrl && (
              <a
                href={section.metadata.buttonUrl}
                className="inline-block bg-white px-6 py-3 rounded-lg font-semibold"
                style={{ color: '#2B686C' }}
                target="_blank"
                rel="noopener noreferrer"
              >
                {section.metadata.buttonText}
              </a>
            )}
          </div>
        </div>
      );

    default:
      return null;
  }
};

const BlogPreviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const go = useNavigationWithLoading();

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      try {
        // Fetch by ID. Adding preview=true allows fetching unpublished drafts.
        // Also append a timestamp to bust any browser caching so dynamic updates show immediately.
        const res = await fetch(`${BACKEND_URL}/api/blogs/${id}?preview=true&t=${Date.now()}`);
        if (!res.ok) throw new Error('Not found');
        const payload = await res.json();
        // support { success:true, data:{blog} } or legacy shapes
        const blog = (payload && payload.data && payload.data.blog) || payload.blog || payload;
        setPost(blog);
      } catch (err) {
        console.error('Failed to load blog preview', err);
        // Might render a generic error message or redirect instead
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id, navigate]);

  if (loading) return (<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary" /></div>);
  if (!post) return null;

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-8">
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
            <p className="font-bold">Preview Mode</p>
            <p>You are viewing a draft preview. This content may not be published yet.</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-sm flex items-center gap-2" style={{ color: '#2B686C' }}><ArrowLeft /> Back to editor</button>
        </div>

        <article className="mx-auto">
          {/* Header Info */}
          <header className="mb-8">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(post.createdAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.author}
              </div>
              {post.readTime && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime} min read
                </div>
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-2">{post.title}</h1>
            {post.subtitle && <h2 className="text-2xl text-gray-600 mb-4">{post.subtitle}</h2>}

            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: 'rgba(43, 104, 108, 0.15)', color: '#2B686C' }}>
                {post.category}
              </span>
              {post.tags && post.tags.map((tag: string, index: number) => (
                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Main Body Content */}
          {(post.richTextContent || (!post.sections || post.sections.length === 0)) && (
            <div className="prose prose-lg sm:prose-xl max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-img:rounded-2xl prose-img:shadow-lg prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl mb-12">
              {post.richTextContent ? (
                <div dangerouslySetInnerHTML={{ __html: post.richTextContent }} />
              ) : post.content ? (
                <p className="text-lg text-gray-700 leading-relaxed">{post.content}</p>
              ) : null}
            </div>
          )}

          {/* Advanced Modules / Sections */}
          {post.sections && post.sections.length > 0 && (
            <div className="space-y-8">
              {post.sections
                .filter((section: Section) => section.visible)
                .sort((a: Section, b: Section) => a.order - b.order)
                .map(renderSection)}
            </div>
          )}

          {/* Tags & Share */}
          <div className="mt-12 flex items-center justify-between pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3">
              {(post.tags || []).slice(0, 5).map((tag: string) => (
                <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                aria-label="share"
                className="text-gray-600"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: post.title,
                      text: post.excerpt,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    // Could add a toast notification here
                  }
                }}
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPreviewPage;
