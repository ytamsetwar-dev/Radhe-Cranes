import React from 'react';
import { ShieldCheck, Truck, ArrowRight, Phone, Calculator, CheckCircle2, Award } from 'lucide-react';

export default function Hero() {
  const stats = [
    { label: 'Max Lifting Capacity', value: '250T+', unit: 'Tons' },
    { label: 'Experience in Region', value: '15+', unit: 'Years' },
    { label: 'Completed Erection Projects', value: '500+', unit: 'Sites' },
    { label: 'Safety Compliance', value: '100%', unit: 'Zero Accident' },
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_crane.png"
          alt="Heavy Crane Rental and Steel Erection"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110 transform transition-transform duration-1000"
          onError={(e) => {
            // Fallback gradient if image loads slowly
            e.target.style.display = 'none';
          }}
        />
        {/* Dark Industrial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#121418] via-[#121418]/90 to-[#121418]/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-transparent to-[#121418]/70"></div>
        
        {/* Hazard Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFB800_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Safety & Location Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24]/90 border border-[#FFB800]/40 text-xs sm:text-sm text-gray-200 backdrop-blur-md shadow-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800] animate-ping"></span>
              <ShieldCheck className="w-4 h-4 text-[#FFB800]" />
              <span className="font-semibold text-white">Certified Heavy Lifting & Crane Rental Specialist</span>
              <span className="text-gray-500">|</span>
              <span className="text-[#FFB800] font-medium">Secunderabad & Hyderabad</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase font-['Teko'] leading-[0.95]">
                UNMATCHED POWER. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] via-[#FFD054] to-amber-500">
                  PRECISION HEAVY LIFTING
                </span> <br />
                & CRANE RENTALS.
              </h1>
              <p className="text-base sm:text-xl text-gray-300 max-w-2xl font-light leading-relaxed pt-2">
                Heavy Erection Works provides heavy telescopic hydraulic cranes (20T to 250T+), lattice boom crawler cranes, and professional rigging teams for industrial plants, infrastructure projects, and factory erection across Telangana.
              </p>
            </div>

            {/* Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl text-xs sm:text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>20 Ton to 250+ Ton Telescopic Cranes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>24/7 Emergency Mobilization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>Third-Party Inspection (TPI) Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>Govt-Licensed Expert Operators</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#fleet"
                className="flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold px-7 py-4 rounded-xl text-base transition-all transform hover:-translate-y-1 shadow-xl shadow-[#FFB800]/25 group"
              >
                <Truck className="w-5 h-5 fill-current" />
                <span>EXPLORE FLEET</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#calculator"
                className="flex items-center gap-2 bg-[#1A1D24] hover:bg-[#252A36] text-white border border-gray-700 hover:border-[#FFB800] font-bold px-7 py-4 rounded-xl text-base transition-all transform hover:-translate-y-1 backdrop-blur-md shadow-lg"
              >
                <Calculator className="w-5 h-5 text-[#FFB800]" />
                <span>GET INSTANT QUOTE</span>
              </a>
            </div>

            {/* Call Direct Box */}
            <div className="pt-4 flex items-center gap-4 text-xs sm:text-sm text-gray-400">
              <span className="font-semibold text-gray-300">Need Immediate Booking?</span>
              <a 
                href="tel:+919866273352" 
                className="flex items-center gap-1.5 text-[#FFB800] hover:underline font-bold text-base"
              >
                <Phone className="w-4 h-4 fill-current" />
                +91 9866273352
              </a>
            </div>

          </div>

          {/* Right Column: Key Feature Card Accent */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-6 relative overflow-hidden yellow-glow">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFB800]/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="hazard-stripe h-2 rounded-full w-full"></div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#FFB800] text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Heavy Lift Guarantee</span>
                </div>
                <h3 className="text-2xl font-black text-white uppercase font-['Teko']">
                  Secunderabad & Hyderabad Hub
                </h3>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                We specialize in complex, high-risk industrial lifts with precision positioning, customized rigging design, and complete site safety management.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3 rounded-lg bg-[#121418] border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Standard Turnaround:</span>
                  <span className="text-[#FFB800] font-bold">Under 2 Hours</span>
                </div>
                <div className="p-3 rounded-lg bg-[#121418] border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Boom Reach:</span>
                  <span className="text-white font-bold">Up to 80+ Meters</span>
                </div>
                <div className="p-3 rounded-lg bg-[#121418] border border-gray-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Support Region:</span>
                  <span className="text-white font-bold">Entire Telangana</span>
                </div>
              </div>

              <a
                href="https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20am%20looking%20for%20a%20crane%20rental%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition-colors shadow-md"
              >
                Instant WhatsApp Inquiry
              </a>
            </div>
          </div>

        </div>

        {/* Ticker Bar / Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-[#1A1D24]/80 backdrop-blur-md p-5 rounded-xl border border-gray-800/80 hover:border-[#FFB800]/50 transition-all text-center group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FFB800] font-['Teko'] tracking-wide group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-gray-200 uppercase tracking-wider">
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
