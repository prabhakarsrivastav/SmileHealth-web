import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

const ThankYouModal = ({
  isOpen,
  onClose,
  title = "Thank You!",
  message = "We've received your submission and will get back to you shortly."
}: ThankYouModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-orange-100 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-orange-600" />
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">{message}</p>

          <Button
            onClick={onClose}
            className="w-full py-4 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ backgroundColor: '#F38821' }}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ThankYouModal;
