import technologyImage from "@/assets/technology.webp";

const TechnologySection = () => {
  return (
    <section className="py-12 md:py-16\" style={{background: 'linear-gradient(135deg, rgba(240, 249, 255, 0.5) 0%, rgba(255, 244, 230, 0.4) 100%)'}}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto"><div className="bg-background rounded-3xl shadow-2xl p-12 border-4 border-secondary/20"><div className="grid lg:grid-cols-2 gap-12"><img 
          src={technologyImage} 
          alt="Advanced dental technology" 
          className="rounded-2xl"
          loading="lazy"
          decoding="async"
        /><div><h2 className="text-4xl font-serif font-bold mb-6">Cutting-Edge Technology</h2><p className="text-muted-foreground">State-of-the-art equipment for superior results.</p></div></div></div></div>
      </div>
    </section>
  );
};

export default TechnologySection;
