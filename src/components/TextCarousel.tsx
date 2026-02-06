import { useState, useEffect } from "react";

export const TextCarousel = () => {
    const [index, setIndex] = useState(0);

    const items = [
        {
            text: "TOP-RATED DENTIST IN NEPEAN, GLOUCESTER & OTTAWA",
            subtext: "WITH 200+ GOOGLE REVIEWS"
        },
        {
            text: "WE ACCEPT CANADIAN DENTAL CARE PLAN (CDCP)",
            subtext: "Call Us today for more details!"
        },
        {
            text: "YOUR SMILE, OUR PRIORITY",
            subtext: "Now Accepting New Patients, Emergency Visits, and a Range of Insurance Plans for Hassle-Free Care"
        },
        {
            text: "WELCOME TO SMILE HEALTH DENTAL",
            subtext: "Empowering Smiles with Compassionate Dental Care in Ottawa"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % items.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="absolute inset-0 z-20 flex items-center justify-center overflow-hidden pointer-events-none">
            {/* Dark gradient overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20"></div>

            {items.map((item, i) => (
                <div
                    key={i}
                    className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-8 transition-all duration-1000 ease-in-out ${i === index
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95"
                        }`}
                >
                    {/* Glassmorphism container */}
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-5 sm:px-10 sm:py-8 shadow-2xl max-w-2xl mx-auto">
                        <h3
                            className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3 uppercase leading-tight tracking-wide"
                            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8), 0 4px 20px rgba(0,0,0,0.6)' }}
                        >
                            {item.text}
                        </h3>
                        <p
                            className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 font-medium leading-relaxed"
                            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.7)' }}
                        >
                            {item.subtext}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};
