import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navigation = ({ activeTab, onTabChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { id: "about", label: "About Us" },
    { id: "people", label: "People" },
    { id: "practice", label: "Practice Areas" },
    { id: "awareness", label: "Awareness" },
    { id: "media", label: "Media Coverage" },
    { id: "contact", label: "Get in Touch" },
    { id: "testimonials", label: "Testimonials" },
  ];

  const handleTabClick = (tabId) => {
    onTabChange(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex bg-white shadow-legal border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center relative">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`nav-tab ${activeTab === tab.id ? "active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
            
            {/* Animated indicator */}
            <div
              className="nav-indicator"
              style={{
                width: `${100 / tabs.length}%`,
                left: `${(tabs.findIndex(t => t.id === activeTab) * 100) / tabs.length}%`,
              }}
            />
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        {/* Mobile Header */}
        <div className="bg-white shadow-legal border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="font-heading text-lg font-semibold text-primary">
            {tabs.find(t => t.id === activeTab)?.label}
          </h2>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-primary" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="bg-white border-b border-gray-200 shadow-lg">
            <div className="py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`block w-full text-left px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-primary bg-secondary/50 border-r-4 border-gold"
                      : "text-muted-foreground hover:text-primary hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navigation;