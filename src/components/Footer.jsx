import React from 'react';
import { Phone, MapPin, HardHat, ShieldCheck, ArrowUp, Truck } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0B0E] border-t border-gray-800/80 text-gray-400 text-xs">
      {/* Top Hazard Stripe Accent */}
      <div className="hazard-stripe h-1.5 w-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFB800] text-black font-black flex items-center justify-center text-xl shadow-lg">
                <Truck className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white uppercase font-['Teko']">
                CHARANJIT <span className="text-[#FFB800]">CRANES</span>
              </span>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Charanjit Transport Company is a premier provider of heavy hydraulic crane rentals, lattice crawler cranes, structural steel erection, and heavy industrial machinery shifting based in Delhi.
            </p>

            {/* 3 Contact Numbers */}
            <div className="space-y-2 pt-2">
              <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">
                Delhi Dispatch Numbers:
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <a
                  href="tel:+919811166942"
                  className="flex items-center gap-1.5 font-bold text-[#FFB800] hover:underline bg-[#121418] px-3 py-1.5 rounded-lg border border-gray-800"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  <span>98111 66942</span>
                </a>
                <a
                  href="tel:+919811166942"
                  className="flex items-center gap-1.5 font-extrabold text-white hover:text-[#FFB800] bg-[#121418] px-3 py-1.5 rounded-lg border border-gray-800"
                >
                  <Phone className="w-3.5 h-3.5 fill-current text-[#FFB800]" />
                  <span>98111 66942</span>
                </a>
                <a
                  href="tel:+919953405537"
                  className="flex items-center gap-1.5 font-bold text-gray-300 hover:text-[#FFB800] bg-[#121418] px-3 py-1.5 rounded-lg border border-gray-800"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
                  <span>99534 05537</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Teko'] text-base">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-[#FFB800] transition-colors">Home & Overview</a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-[#FFB800] transition-colors">Charanjit Transport Company Fleet (10T - 500T)</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#FFB800] transition-colors">Delhi Crane Tonnage Calculator</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFB800] transition-colors">Structural Steel Erection</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#FFB800] transition-colors">Completed Projects Gallery</a>
              </li>
              <li>
                <a href="#safety" className="hover:text-[#FFB800] transition-colors">Safety Certifications & TPI</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFB800] transition-colors">Contact & Dispatch Yard</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Service Areas */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Teko'] text-base">
              DELHI & Delhi REGIONS
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              We deploy cranes across major industrial zones and infrastructure corridors in Central India:
            </p>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-300">
              <span className="bg-[#121418] p-2 rounded-lg border border-gray-800">• MIDC Butibori Hub</span>
              <span className="bg-[#121418] p-2 rounded-lg border border-gray-800">• Hingna Industrial Belt</span>
              <span className="bg-[#121418] p-2 rounded-lg border border-gray-800">• Kalmeshwar Zone</span>
              <span className="bg-[#121418] p-2 rounded-lg border border-gray-800">• Wardha & Bhandara</span>
              <span className="bg-[#121418] p-2 rounded-lg border border-gray-800">• Delhi Metro Corridor</span>
              <span className="bg-[#121418] p-2 rounded-lg border border-gray-800">• Central India Region</span>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>
            © {new Date().getFullYear()} <strong className="text-gray-300">Charanjit Transport Company Delhi</strong>. All Rights Reserved. Heavy Lifting & Crane Rental Services.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gray-300 hover:text-[#FFB800] bg-[#121418] px-3.5 py-2 rounded-xl border border-gray-800 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FFB800]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
