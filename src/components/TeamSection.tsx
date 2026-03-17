import { Button } from "@/components/ui/button";
import { Mail, Award } from "lucide-react";
import dentist1 from "@/assets/dentist-1.webp";
import dentist2 from "@/assets/dentist-2.webp";
import dentist3 from "@/assets/dentist-3.webp";

const team = [
  { name: "Dr. Michael Chen, DDS", role: "Lead Dentist & Practice Owner", specialty: "Restorative & Implant Dentistry", image: dentist1, color: "bg-primary", bio: "25+ years of experience creating beautiful, healthy smiles" },
  { name: "Dr. Sarah Martinez, DMD", role: "Cosmetic & Aesthetic Specialist", specialty: "Smile Design & Veneers", image: dentist2, color: "bg-secondary", bio: "Expert in transforming smiles with artistic precision" },
  { name: "Dr. Emily Thompson, DDS", role: "Family & Pediatric Dentist", specialty: "Children's Dental Care", image: dentist3, color: "bg-primary", bio: "Making dental visits fun and stress-free for kids" },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-12 md:py-16" style={{background: 'linear-gradient(135deg, rgba(255, 244, 230, 0.4) 0%, rgba(240, 249, 255, 0.5) 100%)'}}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-3">Meet Our Experts</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">Exceptional Dentists, Exceptional Care</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 shadow-xl">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 right-4"><div className="w-12 h-12 rounded-full bg-background/90 backdrop-blur flex items-center justify-center shadow-lg"><Award className="w-6 h-6 text-primary" /></div></div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">{member.name}</h3>
              <p className="text-primary font-semibold">{member.role}</p>
              <p className="text-muted-foreground">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
