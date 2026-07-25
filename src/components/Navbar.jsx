import React, { useState, useEffect } from 'react';
import { Phone, ShieldAlert, Menu, X, ChevronRight, HardHat, Clock, MapPin } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Load Calculator', href: '#calculator' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Safety', href: '#safety' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner with Hotline */}
      <div className="bg-[#0A0B0E] border-b border-gray-800 text-xs py-2 px-4 text-gray-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 text-[#FFB800] font-semibold">
              <HardHat className="w-3.5 h-3.5" />
              <span>Certified Heavy Lifting Operations</span>
            </span>
            <span className="hidden md:inline-block text-gray-600">|</span>
            <span className="hidden md:flex items-center gap-1 text-gray-400">
              <MapPin className="w-3.5 h-3.5 text-[#FFB800]" />
              Secunderabad, Hyderabad & Surrounding Areas
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="tel:+919866273352" 
              className="flex items-center gap-1.5 hover:text-[#FFB800] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
              <span className="font-bold text-white">+91 9866273352</span>
            </a>
            <span className="text-gray-600">|</span>
            <a 
              href="tel:+919948990020" 
              className="flex items-center gap-1.5 hover:text-[#FFB800] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
              <span className="font-semibold text-gray-300">+91 9948990020</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#121418]/95 backdrop-blur-md shadow-2xl py-3 border-b border-gray-800/80' 
            : 'bg-[#121418]/80 backdrop-blur-sm py-4 border-b border-gray-800/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-lg bg-[#FFB800] text-black font-black flex items-center justify-center text-xl shadow-lg shadow-[#FFB800]/20 group-hover:scale-105 transition-transform relative overflow-hidden">
              <div className="absolute inset-0 hazard-stripe-sm opacity-20"></div>
              <span className="relative z-10 font-['Teko'] tracking-wider text-2xl uppercase">HEW</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase font-['Teko']">
                  HEAVY ERECTION <span className="text-[#FFB800]">WORKS</span>
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-medium tracking-wider uppercase -mt-1 hidden sm:block">
                Professional Heavy Lifting & Crane Rentals
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 bg-[#1A1D24]/80 p-1.5 rounded-full border border-gray-800">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#FFB800] hover:bg-gray-800/60 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Phone Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+919866273352"
              className="flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A600] text-black font-bold px-5 py-2.5 rounded-lg text-sm transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#FFB800]/20"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-gray-800 text-gray-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#16181F] border-b border-gray-800 px-4 pt-3 pb-6 space-y-2 mt-2 animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 text-base font-medium text-gray-300 hover:text-[#FFB800] hover:bg-gray-800/50 rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-gray-800 flex flex-col gap-2">
              <a
                href="tel:+919866273352"
                className="flex items-center justify-center gap-2 bg-[#FFB800] text-black font-bold py-3 rounded-md text-sm shadow-md"
              >
                <Phone className="w-4 h-4 fill-current" />
                Call +91 9866273352
              </a>
              <a
                href="https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20am%20looking%20for%20a%20crane%20rental%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-md text-sm transition-colors"
              >
                Quick WhatsApp Quote
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
