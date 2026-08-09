import React from 'react';
import { ShieldCheck, Truck, ArrowRight, Phone, Calculator, CheckCircle2, Award, MapPin } from 'lucide-react';

export default function Hero() {
  const stats = [
    { label: 'Max Heavy Lift Tonnage', value: '500T+', unit: 'Tons Capacity' },
    { label: 'Delhi & MH Experience', value: '18+', unit: 'Years Industry Proven' },
    { label: 'Erection Projects Completed', value: '750+', unit: 'Sites Delivered' },
    { label: 'Safety Compliance Track', value: '100%', unit: 'Zero Incident Record' },
  ];

  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden min-h-[92vh] flex items-center">
      
      {/* Dynamic Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_crane.png"
          alt="Charanjit Transport Company Heavy Lifting and Erection Services Delhi"
          className="w-full h-full object-cover object-center scale-105 filter brightness-65 contrast-125 transform transition-transform duration-1000"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        {/* Dark Industrial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#121418] via-[#121418]/92 to-[#121418]/65"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-transparent to-[#121418]/80"></div>
        
        {/* Hazard Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFB800_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Safety & Location Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1D24]/90 border border-[#FFB800]/50 text-xs sm:text-sm text-gray-200 backdrop-blur-md shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800] animate-ping"></span>
              <ShieldCheck className="w-4 h-4 text-[#FFB800]" />
              <span className="font-bold text-white uppercase tracking-wider">CHARANJIT TRANSPORT COMPANY DELHI</span>
              <span className="text-gray-500">|</span>
              <span className="text-[#FFB800] font-semibold flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 inline" />
                Delhi, Delhi
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase font-['Teko'] leading-[0.95]">
                HEAVY CRANE RENTALS & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#FFD054] to-amber-500">
                  STRUCTURAL ERECTION
                </span> <br />
                IN DELHI.
              </h1>
              <p className="text-base sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed pt-2">
                <strong className="text-[#FFB800]">Charanjit Transport Company</strong> provides heavy hydraulic telescopic cranes (10T to 250T+), lattice boom crawler cranes (50T to 500T), and certified rigger crews for factory erection, power plants, refineries, and infrastructure projects across Delhi and Central India.
              </p>
            </div>

            {/* Key Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl text-xs sm:text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>10 Ton to 500+ Ton Hydraulic & Crawler Fleet</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>24/7 Rapid Emergency Dispatch in Delhi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>TPI Certified Cranes & Tested Rigging Gear</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>Govt-Licensed Expert Heavy Crane Operators</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#fleet"
                className="flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold px-7 py-4 rounded-xl text-sm uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-xl shadow-[#FFB800]/25 group"
              >
                <Truck className="w-5 h-5 fill-current" />
                <span>EXPLORE CHARANJIT FLEET</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#calculator"
                className="flex items-center gap-2 bg-[#1A1D24] hover:bg-[#252A36] text-white border border-gray-700 hover:border-[#FFB800] font-bold px-7 py-4 rounded-xl text-sm uppercase tracking-wider transition-all transform hover:-translate-y-1 backdrop-blur-md shadow-lg"
              >
                <Calculator className="w-5 h-5 text-[#FFB800]" />
                <span>CALCULATE LOAD QUOTE</span>
              </a>
            </div>

            {/* Direct Call Numbers Bar */}
            <div className="pt-4 p-4 rounded-2xl bg-[#1A1D24]/80 border border-gray-800/80 max-w-2xl space-y-2 backdrop-blur-md">
              <div className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center justify-between">
                <span>Direct Contact Hotlines (Click to Call):</span>
                <span className="text-[#FFB800] font-semibold text-[11px]">Delhi Hub 24/7</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <a 
                  href="tel:+919811166942" 
                  className="flex items-center justify-center gap-1.5 bg-[#121418] hover:bg-[#252A36] border border-[#FFB800]/40 text-[#FFB800] p-2.5 rounded-xl font-bold transition-all"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  <span>93211 0139</span>
                </a>
                <a 
                  href="tel:+919811166942" 
                  className="flex items-center justify-center gap-1.5 bg-[#FFB800] hover:bg-[#E5A600] text-black p-2.5 rounded-xl font-extrabold transition-all shadow-md"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  <span>96194 44055</span>
                </a>
                <a 
                  href="tel:+919953405537" 
                  className="flex items-center justify-center gap-1.5 bg-[#121418] hover:bg-[#252A36] border border-gray-700 text-white p-2.5 rounded-xl font-bold transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
                  <span>99200 86069</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Key Feature Card */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-6 relative overflow-hidden yellow-glow">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFB800]/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="hazard-stripe h-2 rounded-full w-full"></div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#FFB800] text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Delhi Heavy Lifting Leader</span>
                </div>
                <h3 className="text-2xl font-black text-white uppercase font-['Teko']">
                  CHARANJIT TRANSPORT COMPANY DISPATCH
                </h3>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                Specialized in heavy plant erection, high-altitude structural lifts, transformer placement, and girder launching across Delhi industrial zones.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3 rounded-xl bg-[#121418] border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Response Speed:</span>
                  <span className="text-[#FFB800] font-bold">Within 1 Hour</span>
                </div>
                <div className="p-3 rounded-xl bg-[#121418] border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Max Boom Height:</span>
                  <span className="text-white font-bold">Up to 110+ Meters</span>
                </div>
                <div className="p-3 rounded-xl bg-[#121418] border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Primary Hub:</span>
                  <span className="text-white font-bold">Delhi & MIDC Butibori</span>
                </div>
              </div>

              <a
                href="https://wa.me/919811166942?text=Hi%20Charanjit%20Cranes%20Delhi,%20I%20need%20a%20crane%20rental%20and%20heavy%20erection%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
              >
                Instant WhatsApp Quote
              </a>
            </div>
          </div>

        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-[#1A1D24]/80 backdrop-blur-md p-5 rounded-xl border border-gray-800/80 hover:border-[#FFB800]/60 transition-all text-center group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FFB800] font-['Teko'] tracking-wide group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[10px] text-gray-400 font-medium">
                {stat.unit}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
