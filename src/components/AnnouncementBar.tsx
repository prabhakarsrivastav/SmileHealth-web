import { X } from "lucide-react";
import { useState } from "react";

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  if (!isVisible) return null;
  return (<div className="bg-primary text-primary-foreground py-3 px-4 relative"><div className="container mx-auto text-center"><p className="text-sm md:text-base font-medium">🎉 Special: New Patient Exam + Cleaning $99 <a href="#contact" className="underline font-bold">Book Now</a></p></div><button onClick={() => setIsVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2"><X className="w-5 h-5" /></button></div>);
};

export default AnnouncementBar;
