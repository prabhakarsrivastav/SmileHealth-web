import { Calendar, User, ArrowRight, Search, Tag } from "lucide-react";
import heroImg from '@/assets/blog-hero-bg.webp';
import blogEmergencyImg from '@/assets/blog_emergency_care.webp';
import blogTeethWhiteningImg from '@/assets/blog_teeth_whitening.webp';
import { useState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useNavigationWithLoading } from "@/hooks/useNavigationWithLoading";
import { BACKEND_URL } from "@/lib/utils";
import { Helmet } from "react-helmet";

const BlogPage = () => {
  const navigate = useNavigationWithLoading();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [blogs, setBlogs] = useState([]);
  const brandBlue = '#2B686C';
  const brandOrange = '#F38821';
  
  // Local overrides for blog images
  const BLOG_IMAGE_OVERRIDES: Record<string, string> = {
    'Dental Emergency Care: What to Do When You Need Help Fast': blogEmergencyImg,
    'Teeth Whitening: Transform Your Smile in One Visit': blogTeethWhiteningImg
  };

  useEffect(() => {

    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/blogs`);
      const data = await res.json();
      // Handle different response formats
      const rawList = (data && data.data && data.data.blogs) || data.blogs || data;

      // Transform the advanced blog structure to match the expected format
      const blogsWithExtras = (rawList || []).map((blog: any) => {
        // Extract content text from sections or use legacy content
        let contentText = '';
        let heroImage = '';

        if (blog.sections && Array.isArray(blog.sections)) {
          // Extract text from sections
          contentText = blog.sections
            .filter((section: any) => section.visible && (section.type === 'text' || section.type === 'hero'))
            .map((section: any) => {
              if (section.type === 'hero' && section.images && section.images[0]) {
                heroImage = section.images[0].url;
              }
              return section.content || section.title || '';
            })
            .join(' ');

          // If no hero image found in sections, look for image in other section types
          if (!heroImage) {
            const imageSection = blog.sections.find((section: any) =>
              section.visible && section.type === 'image' && section.images && section.images[0]
            );
            if (imageSection) {
              heroImage = imageSection.images[0].url;
            }
          }
        } else if (blog.richTextContent) {
          // Legacy rich text content
          contentText = blog.richTextContent.replace(/<[^>]*>/g, '');
        } else if (blog.content && Array.isArray(blog.content)) {
          // Legacy content blocks
          contentText = blog.content
            .filter((block: any) => block.type === 'paragraph' || block.type === 'heading' || block.type === 'quote')
            .map((block: any) => block.text || '')
            .join(' ');
        }

        return {
          id: blog._id,
          slug: blog.slug || blog._id,
          title: blog.title,
          subtitle: blog.subtitle,
          author: blog.author || "Dr. Avneet Dhaliwal",
          category: blog.category || "General Dentistry",
          image: BLOG_IMAGE_OVERRIDES[blog.title] || heroImage || blog.heroImage || blog.image || heroImg,
          readTime: blog.readTime ? `${blog.readTime} min read` : "5 min read",

          date: blog.createdAt || blog.date,
          excerpt: blog.excerpt || (contentText ? contentText.substring(0, 150) + "..." : blog.title),
          content: contentText, // Add content field for search
          tags: blog.tags || [],
          published: blog.published,
          featured: blog.featured
        };
      });

      // Filter to only show published blogs
      const publishedBlogs = blogsWithExtras.filter((blog: any) => blog.published !== false);
      setBlogs(publishedBlogs);

      // Extract unique categories
      const uniqueCategories = ["All", ...new Set(publishedBlogs.map((blog: any) => blog.category).filter(Boolean))];
      // Update categories dynamically if needed
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setBlogs([]); // Fallback to empty
    }
  };

  const categories = ["All", "General Dentistry", "Cosmetic Dentistry", "Preventive Care", "Patient Care", "Technology"];

  const filteredPosts = blogs.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Dental Health Blog | Smile Health Ottawa</title>
        <meta name="description" content="Stay informed with the latest dental health tips, news, and insights from the expert team at Smile Health Dental in Ottawa." />
      </Helmet>
      <Navigation />

      {/* --- HERO: mirror of Insurance/Financing page style --- */}
      <section className="relative lg:py-48 overflow-hidden z-10">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Comfortable dental environment"
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(30%)' }}
          />
          <div className="absolute inset-0 mix-blend-multiply" style={{ backgroundColor: 'rgba(205, 146, 115, 0.85)' }}></div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(205, 146, 115, 0.85), rgba(205, 146, 115, 0.7), transparent)' }}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border backdrop-blur-sm mb-6" style={{ borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.05)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-90">Blog & Resources</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight">
              <span className="block text-white">Smile Health</span>
              <span className="block italic font-light" style={{ color: 'rgba(255,255,255,0.95)' }}>Blog & Resources</span>
            </h1>

            <p className="text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-8" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Expert dental tips, care guides, and insights from Dr. Avneet Dhaliwal. Stay informed about your oral health and discover ways to maintain your beautiful smile.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                className="h-14 px-10 rounded-full text-white text-lg font-semibold shadow-xl"
                style={{ backgroundColor: '#2B686C' }}
              >
                Read Latest
              </Button>
              <Button
                variant="outline"
                className="h-14 px-10 rounded-full text-lg font-semibold border-2 bg-white"
                style={{ borderColor: '#2B686C', color: '#2B686C' }}
              >
                Subscribe <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar - Full Width */}
      <section className="py-6 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto mb-6">
          <div className="relative">
            <div className="flex items-center bg-white border-2 border-gray-200 rounded-2xl px-6 py-4">
              <Search className="w-6 h-6 text-gray-400 mr-4 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search articles, topics, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 outline-none text-gray-800 placeholder-gray-400 bg-transparent text-base font-medium"
              />
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-gray-700 text-sm font-semibold uppercase tracking-wide px-2">Filter by Category</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-5 py-2.5 rounded-full font-semibold text-sm border-2"
                style={{
                  background: selectedCategory === category
                    ? brandBlue
                    : 'white',
                  color: selectedCategory === category ? 'white' : brandBlue,
                  borderColor: selectedCategory === category ? brandBlue : '#e2e8f0',
                  boxShadow: selectedCategory === category
                    ? `0 6px 16px ${brandBlue}25`
                    : 'none',
                }}
              >
                <span className="flex items-center gap-2">
                  {selectedCategory === category && <span className="text-base">✓</span>}
                  {category}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-6 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg border cursor-pointer"
                  onClick={() => navigate(`/blog/${post.slug || post.id}`)}
                  style={{ borderColor: `${brandBlue}20` }}
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-64" style={{ backgroundColor: `${brandBlue}10` }}>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-5 right-5">
                      <span
                        className="px-5 py-2 rounded-full text-xs font-bold text-white"
                        style={{
                          background: brandOrange,
                          boxShadow: `0 4px 12px ${brandOrange}40`
                        }}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 space-y-5">
                    <div className="flex items-center gap-5 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 flex-shrink-0" style={{ color: brandOrange }} />
                        <span className="font-semibold">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: brandOrange }}></div>
                      <span style={{ color: brandBlue }} className="font-bold">{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 text-base leading-relaxed line-clamp-3">
                      {post.content.substring(0, 150) + "..."}
                    </p>

                    <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                      <User className="w-5 h-5 flex-shrink-0" style={{ color: brandBlue }} />
                      <span className="text-sm font-semibold text-gray-700">{post.author}</span>
                    </div>

                    <div className="pt-2">
                      <button className="inline-flex items-center gap-2 text-base font-bold" style={{ color: brandOrange }} onClick={() => navigate(`/blog/${post.slug || post.id}`)}>
                        Read More
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{ backgroundColor: `${brandBlue}20` }}>
                <Search className="w-8 h-8" style={{ color: brandBlue }} />
              </div>
              <p className="text-xl text-gray-600 mb-6 font-semibold">No articles found</p>
              <p className="text-gray-500 mb-10 max-w-md mx-auto">Try adjusting your search or filter criteria to find what you're looking for.</p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="px-8 py-4 rounded-xl font-bold text-white text-base shadow-lg"
                style={{ backgroundColor: brandOrange }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-6 px-6 relative overflow-hidden" style={{ backgroundColor: '#2B686C' }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
            Have Dental<br />Questions?
          </h2>
          <p className="text-xl text-white mb-10 max-w-2xl mx-auto leading-relaxed">
            Can't find what you're looking for? Schedule a consultation with Dr. Avneet Dhaliwal and get personalized dental advice.
          </p>
          <Button
            className="h-14 px-10 rounded-full text-white text-lg font-semibold shadow-xl hover:scale-105 transition-transform"
            style={{ backgroundColor: brandOrange }}
            onClick={() => navigate('/#emergency-form')}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Book Appointment
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
