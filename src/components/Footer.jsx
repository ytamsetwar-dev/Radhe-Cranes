import React from 'react';
import { Phone, MapPin, HardHat, ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0B0E] border-t border-gray-800/80 text-gray-400 text-xs">
      {/* Top Stripe Accent */}
      <div className="hazard-stripe h-1.5 w-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FFB800] text-black font-black flex items-center justify-center text-xl font-['Teko'] shadow-lg">
                HEW
              </div>
              <span className="text-2xl font-black tracking-tight text-white uppercase font-['Teko']">
                HEAVY ERECTION <span className="text-[#FFB800]">WORKS</span>
              </span>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Professional heavy lifting, structural steel erection, and mobile hydraulic & crawler crane rental services. Servicing Secunderabad, Hyderabad, and surrounding industrial hubs across Telangana.
            </p>

            <div className="space-y-2 pt-2">
              <a
                href="tel:+919866273352"
                className="flex items-center gap-2 text-sm font-extrabold text-[#FFB800] hover:underline"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>+91 9866273352</span>
              </a>
              <a
                href="tel:+919948990020"
                className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-[#FFB800]"
              >
                <Phone className="w-4 h-4 text-[#FFB800]" />
                <span>+91 9948990020</span>
              </a>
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
                <a href="#fleet" className="hover:text-[#FFB800] transition-colors">Crane Fleet (20T - 250T+)</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#FFB800] transition-colors">Tonnage & Load Estimator</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFB800] transition-colors">Structural Steel Erection</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#FFB800] transition-colors">Recent Work Gallery</a>
              </li>
              <li>
                <a href="#safety" className="hover:text-[#FFB800] transition-colors">Safety Standards & TPI</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFB800] transition-colors">Contact & Location</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Service Areas */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Teko'] text-base">
              SERVICE REGIONS & HUBS
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              We operate across all major industrial estates and infrastructure corridors:
            </p>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-300">
              <span className="bg-[#121418] p-2 rounded border border-gray-800">• Secunderabad Zone</span>
              <span className="bg-[#121418] p-2 rounded border border-gray-800">• Hyderabad Metro</span>
              <span className="bg-[#121418] p-2 rounded border border-gray-800">• Cherlapally Park</span>
              <span className="bg-[#121418] p-2 rounded border border-gray-800">• Pashamylaram Hub</span>
              <span className="bg-[#121418] p-2 rounded border border-gray-800">• Patancheru Estate</span>
              <span className="bg-[#121418] p-2 rounded border border-gray-800">• Telangana State</span>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>
            © {new Date().getFullYear()} <strong className="text-gray-300">Heavy Erection Works</strong>. All Rights Reserved. Professional Heavy Lifting & Crane Rental Services.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gray-400 hover:text-[#FFB800] bg-[#121418] px-3 py-1.5 rounded-lg border border-gray-800 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
