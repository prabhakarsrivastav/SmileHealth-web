import { X } from "lucide-react";
import { useState } from "react";

const AnnouncementBar = ({ data }: { data?: any }) => {
  const [isVisible, setIsVisible] = useState(true);
  
  const text = data?.text || "🎉 Special: New Patient Exam + Cleaning $99";
  const link = data?.link || "#contact";
  const active = data?.isActive !== undefined ? data.isActive : true;

  if (!isVisible || !active) return null;

  return (
    <div className="bg-primary text-primary-foreground py-3 px-4 relative">
      <div className="container mx-auto text-center">
        <p className="text-sm md:text-base font-medium">
          {text} <a href={link} className="underline font-bold">Book Now</a>
        </p>
      </div>
      <button onClick={() => setIsVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors">
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

export default AnnouncementBar;
