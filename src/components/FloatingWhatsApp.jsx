import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = "https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20am%20looking%20for%20a%20crane%20rental%20quote.";

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip on Hover */}
      <div className="absolute bottom-full right-0 mb-3 hidden group-hover:block bg-[#1A1D24] text-white text-xs font-semibold py-2 px-3.5 rounded-xl border border-gray-800 shadow-2xl whitespace-nowrap animate-fadeIn">
        <span className="text-[#FFB800]">Instant Quote?</span> Chat on WhatsApp
        <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-[#1A1D24]"></div>
      </div>

      {/* Pulsing Ripple Background Effect */}
      <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30 pointer-events-none"></div>

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Heavy Erection Works on WhatsApp"
        className="w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 relative z-10 border-2 border-white/20"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
}
