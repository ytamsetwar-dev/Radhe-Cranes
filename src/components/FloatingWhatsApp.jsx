import React, { useState } from 'react';
import { MessageSquare, Phone, X, ChevronUp, MapPin } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  const phoneNumbers = [
    { number: '9811166942', display: '+91 98111 66942', label: 'Dispatch Line 1' },
    { number: '9811166942', display: '+91 98111 66942', label: 'Line 2 (WhatsApp)' },
    { number: '9953405537', display: '+91 99534 05537', label: 'Dispatch Line 3' },
  ];

  return (
    <div className="fixed bottom-6 left-6 z-50">
      
      {/* Quick Menu Popover */}
      {open && (
        <div className="mb-3 bg-[#1A1D24] text-white p-4 rounded-2xl border border-[#FFB800]/50 shadow-2xl space-y-3 w-72 animate-fadeIn yellow-glow">
          <div className="flex items-center justify-between border-b border-gray-800 pb-2">
            <div>
              <span className="text-xs font-black text-[#FFB800] uppercase tracking-wider block">
                CHARANJIT TRANSPORT COMPANY DELHI
              </span>
              <span className="text-[10px] text-gray-400 font-medium">Instant Call & WhatsApp Dispatch</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Phone Buttons */}
          <div className="space-y-2">
            {phoneNumbers.map((item, idx) => (
              <a
                key={idx}
                href={`tel:+91${item.number}`}
                className="flex items-center justify-between bg-[#121418] hover:bg-[#252A36] p-2.5 rounded-xl border border-gray-800 text-xs font-bold transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
                  <span>{item.display}</span>
                </div>
                <span className="text-[10px] text-gray-400 font-normal">{item.label}</span>
              </a>
            ))}
          </div>

          {/* WhatsApp Direct Action */}
          <a
            href="https://wa.me/919811166942?text=Hi%20Charanjit%20Cranes%20Delhi,%20I%20need%20a%20crane%20rental%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-md"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="text-[10px] text-gray-400 text-center flex items-center justify-center gap-1">
            <MapPin className="w-3 h-3 text-[#FFB800]" />
            <span>Serving Delhi & MIDC Butibori</span>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <div className="relative group">
        <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25 pointer-events-none"></div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Contact Charanjit Transport Company Dispatch"
          className="w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 relative z-10 border-2 border-white/20"
        >
          {open ? <X className="w-6 h-6" /> : <MessageSquare className="w-7 h-7 fill-current" />}
        </button>
      </div>

    </div>
  );
}
