import { useState } from "react";
import { Button } from "@/components/ui/button";
import clinicReception from "@/assets/clinic-reception.webp";
import dentalConsultation from "@/assets/dental-consultation.webp";
import pediatricDentistry from "@/assets/pediatric-dentistry.webp";
import invisalignTreatment from "@/assets/invisalign-treatment.webp";

const defaultGallery = [
  {
    image: clinicReception,
    title: "Modern Reception Area",
    category: "Facility",
  },
  {
    image: dentalConsultation,
    title: "Friendly Consultation",
    category: "Services",
  },
  {
    image: pediatricDentistry,
    title: "Kid-Friendly Environment",
    category: "Pediatric",
  },
  {
    image: invisalignTreatment,
    title: "Straumann Clear Aligners Consultation",
    category: "Cosmetic",
  },
];

const GallerySection = ({ data }: { data?: any }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  
  // CMS Data
  const title = data?.title || "See Our Dental Gallery";
  const subtitle = data?.subtitle || "Our Practice";
  const gallery = (data?.images && data.images.length > 0) 
    ? data.images.map((img: any) => ({ 
        image: img.src, 
        title: img.alt || "Clinic Photo", 
        category: img.category || "General" 
      })) 
    : defaultGallery;

  const filters = ["All", ...new Set(gallery.map((item: any) => item.category))];

  const filteredGallery =
    activeFilter === "All" ? gallery : gallery.filter((item: any) => item.category === activeFilter);

  return (
    <section className="py-10 sm:py-12 lg:py-14" style={{ background: 'linear-gradient(135deg, rgba(255, 244, 230, 0.3) 0%, rgba(240, 249, 255, 0.4) 100%)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <p className="orange-minimalist font-bold tracking-widest uppercase mb-3 text-xs sm:text-sm" style={{ color: 'var(--secondary-brand, #F38821)' }}>
            {subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4 sm:mb-6">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore our modern, welcoming facility and see why patients love visiting Smile Health Dental.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {filters.map((filter: any) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={
                  activeFilter === filter
                    ? "bg-primary text-white"
                    : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }
                style={activeFilter === filter ? { backgroundColor: 'var(--primary-brand, #2B686C)' } : {}}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {filteredGallery.map((item: any, index: number) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-105"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-white text-sm font-semibold mb-1">{item.category}</div>
                  <div className="text-white text-lg font-bold">{item.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
