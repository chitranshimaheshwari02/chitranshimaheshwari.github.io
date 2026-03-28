import { useState, useEffect } from "react";
import { X } from "lucide-react";
// import { Button } from "./ui/button";

const DisclaimerPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup on initial load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-[scaleIn_0.6s_ease-out]">
        {/* Header */}
        <div className="relative p-6 border-b border-gray-200">
          <div className="text-center">
            <h2 className="text-2xl font-heading font-bold text-primary mb-2">
              Raj Shrivastava and Associates
            </h2>
            <p className="text-lg font-medium text-gold">
              Advocates & Legal Consultants
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-xl font-heading font-semibold text-primary mb-4">
              DISCLAIMER
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              The current rules of the Bar Council of India restrict / prohibit law firms from advertising and soliciting work through communication in the public domain. This website has been designed solely for the purpose of dissemination of basic information about Raj Shrivastava and Associates, which is made available on the specific request of the visitor/user. By clicking on 'AGREE', the visitor acknowledges that:
            </p>
          </div>

          <div className="space-y-3 mb-6 text-gray-700">
            <div className="flex items-start">
              <span className="font-semibold mr-2 text-primary">a)</span>
              <span>the contents of this website do not amount to advertising or solicitation;</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold mr-2 text-primary">b)</span>
              <span>the information provided on the website is meant only for his/her understanding about our activities and who we are on their own volition;</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold mr-2 text-primary">c)</span>
              <span>the contents of this website do not constitute, and shall not be construed as, legal advice or substitute for legal advice;</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold mr-2 text-primary">d)</span>
              <span>the use of this website is completely at the user's own volition and shall not create or amount to an attorney-client relationship;</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold mr-2 text-primary">e)</span>
              <span>Raj Shrivastava and Associates is not liable for the consequence of any action or decision taken by the visitor by relying on the contents of this website or of any external links on this website;</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold mr-2 text-primary">f)</span>
              <span>Raj Shrivastava and Associates does not assume any liability or responsibility for the accuracy, completeness, or usefulness of any information disclosed.</span>
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              onClick={() => setIsOpen(false)}
              className="btn-legal px-12 py-3 text-lg"
            >
              AGREE & CONTINUE
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerPopup;