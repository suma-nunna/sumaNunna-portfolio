import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navLinks.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
      {/* Floating Navbar Container */}
      <div className="bg-white/70 backdrop-blur-md border border-slate-200/80 shadow-sm shadow-slate-200/50 rounded-full px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Brand/Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="text-lg font-bold text-slate-900 hover:text-slate-700 transition-colors duration-200"
          >
            Suma Nunna
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {navLinks.map((link) => {
              const isActive = link.id === activeSection;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`${isActive ? "bg-slate-900 text-white shadow-sm font-medium rounded-full px-4 py-1.5" : "text-slate-600 hover:text-slate-900 px-4 py-1.5"} transition-all duration-200`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-900 hover:text-slate-700 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-200/50 flex flex-col gap-3">
          {navLinks.map((link) => {
            const isActive = link.id === activeSection;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`${isActive ? "bg-slate-900 text-white shadow-sm font-medium rounded-full px-4 py-1.5" : "text-slate-600 hover:text-slate-900"} transition-all duration-200 font-medium py-2 px-2 rounded-lg hover:bg-slate-100/50`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        )}
      </div>
    </nav>
  );
}
