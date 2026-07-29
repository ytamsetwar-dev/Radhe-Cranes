import React, { useState, useEffect } from 'react';
import { Phone, ShieldAlert, Menu, X, ChevronRight, HardHat, MapPin, Truck } from 'lucide-react';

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
    { name: 'Crane Fleet', href: '#fleet' },
    { name: 'Load Calculator', href: '#calculator' },
    { name: 'Services', href: '#services' },
    { name: 'Projects Gallery', href: '#projects' },
    { name: 'Safety Standards', href: '#safety' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner with All 3 Mobile Numbers & Location */}
      <div className="bg-[#0A0B0E] border-b border-gray-800/80 text-xs py-2 px-4 text-gray-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          
          <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-[#FFB800] font-bold uppercase tracking-wider">
              <HardHat className="w-3.5 h-3.5" />
              <span>RADHE CRANES NAGPUR</span>
            </span>
            <span className="hidden sm:inline-block text-gray-600">|</span>
            <span className="flex items-center gap-1 text-gray-300 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#FFB800]" />
              Nagpur, MIDC Butibori, Hingna & Maharashtra
            </span>
          </div>

          {/* 3 Mobile Hotlines */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-gray-400 font-semibold text-[11px] uppercase hidden lg:inline-block">24/7 Hotline:</span>
            <a 
              href="tel:+91932110139" 
              className="flex items-center gap-1 hover:text-[#FFB800] transition-colors font-bold text-white bg-[#1A1D24] px-2.5 py-0.5 rounded border border-gray-800"
            >
              <Phone className="w-3 h-3 text-[#FFB800]" />
              <span>93211 0139</span>
            </a>
            <a 
              href="tel:+919619444055" 
              className="flex items-center gap-1 hover:text-[#FFB800] transition-colors font-bold text-gray-200 bg-[#1A1D24] px-2.5 py-0.5 rounded border border-gray-800"
            >
              <Phone className="w-3 h-3 text-[#FFB800]" />
              <span>96194 44055</span>
            </a>
            <a 
              href="tel:+919920086069" 
              className="flex items-center gap-1 hover:text-[#FFB800] transition-colors font-bold text-gray-200 bg-[#1A1D24] px-2.5 py-0.5 rounded border border-gray-800"
            >
              <Phone className="w-3 h-3 text-[#FFB800]" />
              <span>99200 86069</span>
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
          
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-[#FFB800] text-black font-black flex items-center justify-center text-xl shadow-lg shadow-[#FFB800]/25 group-hover:scale-105 transition-transform relative overflow-hidden">
              <div className="absolute inset-0 hazard-stripe-sm opacity-20"></div>
              <Truck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase font-['Teko'] leading-none">
                  RADHE <span className="text-[#FFB800]">CRANES</span>
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-semibold tracking-widest uppercase -mt-0.5 hidden sm:block">
                Heavy Erection & Crane Rentals • Nagpur
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 bg-[#1A1D24]/90 p-1.5 rounded-full border border-gray-800">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-[#FFB800] hover:bg-gray-800/80 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Direct Call Button */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="tel:+919619444055"
              className="flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A600] text-black font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#FFB800]/25"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call 96194 44055</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#1A1D24] text-gray-300 hover:text-white border border-gray-800 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#16181F] border-b border-gray-800 px-4 pt-3 pb-6 space-y-2 mt-2 animate-fadeIn shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-[#FFB800] hover:bg-gray-800/50 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <div className="pt-4 border-t border-gray-800 space-y-2">
              <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-2">
                Nagpur Dispatch Numbers:
              </div>
              <div className="grid grid-cols-1 gap-2">
                <a
                  href="tel:+91932110139"
                  className="flex items-center justify-center gap-2 bg-[#1A1D24] border border-[#FFB800]/40 text-[#FFB800] font-bold py-2.5 rounded-xl text-xs"
                >
                  <Phone className="w-4 h-4" />
                  Call +91 93211 0139
                </a>
                <a
                  href="tel:+919619444055"
                  className="flex items-center justify-center gap-2 bg-[#FFB800] text-black font-extrabold py-2.5 rounded-xl text-xs shadow-md"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  Call +91 96194 44055
                </a>
                <a
                  href="tel:+919920086069"
                  className="flex items-center justify-center gap-2 bg-[#1A1D24] border border-gray-700 text-white font-bold py-2.5 rounded-xl text-xs"
                >
                  <Phone className="w-4 h-4 text-[#FFB800]" />
                  Call +91 99200 86069
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
