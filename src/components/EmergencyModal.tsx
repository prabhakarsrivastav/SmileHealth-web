import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './ui/button';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmergencyModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if modal has been seen in this session
        const hasSeenModal = sessionStorage.getItem('hasSeenEmergencyModal');

        if (!hasSeenModal) {
            // Show modal after 6 seconds (delay to avoid CLS)
            const timer = setTimeout(() => {
                setIsOpen(true);
                // Prevent body scroll when modal opens
                document.body.style.overflow = 'hidden';
            }, 6000);

            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        // Restore body scroll
        document.body.style.overflow = 'unset';
        sessionStorage.setItem('hasSeenEmergencyModal', 'true');
    };

    const handleServiceClick = () => {
        handleClose();
        navigate('/services/emergency-dentistry');
    };

    if (!isOpen) return null;

    const popupRoot = document.getElementById('popup-root');
    if (!popupRoot) return null;

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="relative bg-[#F8F9FA] rounded-[30px] p-8 md:p-10 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F38821] hover:bg-[#d67315] flex items-center justify-center transition-colors text-white"
                >
                    <X size={20} />
                </button>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Base */}
                        <path d="M30 75 L 70 75" stroke="#7FB5B5" strokeWidth="2" strokeLinecap="round" />
                        <path d="M25 82 L 75 82" stroke="#7FB5B5" strokeWidth="2" strokeLinecap="round" />

                        {/* Dome */}
                        <path d="M30 75 C 30 40, 70 40, 70 75" stroke="#7FB5B5" strokeWidth="2" strokeLinecap="round" />

                        {/* Cross */}
                        <path d="M50 48 L 50 68" stroke="#2B686C" strokeWidth="3" strokeLinecap="round" />
                        <path d="M40 58 L 60 58" stroke="#2B686C" strokeWidth="3" strokeLinecap="round" />

                        {/* Radiating lines (Light/Siren effect) */}
                        <path d="M50 30 L 50 20" stroke="#2B686C" strokeWidth="2" strokeLinecap="round" />
                        <path d="M30 35 L 22 27" stroke="#2B686C" strokeWidth="2" strokeLinecap="round" />
                        <path d="M70 35 L 78 27" stroke="#2B686C" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>

                {/* Content */}
                <div className="text-center space-y-6">
                    <h2 className="text-[#2B686C] text-3xl font-bold leading-tight">
                        Experiencing a Dental Emergency? <br />
                        Call Us Right Away.
                    </h2>

                    <div className="space-y-4 pt-2">
                        <div>
                            <p className="text-[#2B686C] font-semibold text-lg">Call Smile Health Dental</p>
                            <a href="tel:6132250225" className="text-[#F38821] font-bold text-xl hover:underline">
                                613-225-0225
                            </a>
                        </div>
                    </div>

                    <Button
                        onClick={handleServiceClick}
                        className="w-full bg-[#F38821] hover:bg-[#d67315] text-white rounded-full py-6 text-lg font-semibold mt-4 transition-all hover:scale-105"
                    >
                        Our Emergency Dental Service
                    </Button>
                </div>
            </div>
        </div>,
        popupRoot
    );
};

export default EmergencyModal;
