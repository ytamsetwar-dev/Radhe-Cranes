import React, { useState } from 'react';
import { Truck, ShieldCheck, ArrowUpRight, Check, Info, Phone, X, SlidersHorizontal } from 'lucide-react';

export default function FleetSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCrane, setSelectedCrane] = useState(null);

  const categories = [
    { id: 'all', name: 'All Equipment' },
    { id: 'telescopic', name: 'Telescopic Hydraulic (20T - 250T+)' },
    { id: 'crawler', name: 'Crawler Cranes' },
    { id: 'rigging', name: 'Heavy Rigging Gear' },
  ];

  const fleetData = [
    {
      id: 1,
      name: '250 Ton All-Terrain Heavy Hydraulic Crane',
      category: 'telescopic',
      capacity: '250 Tons',
      boomLength: '80 Meters (Main Boom + Fly Jib)',
      radius: 'Up to 68 Meters',
      image: '/images/hero_crane.png',
      tag: 'Heavy Duty Master',
      specs: {
        engine: 'High Power Turbo Diesel',
        drive: '10x8x10 All-Wheel Steering',
        counterweight: '80 Tons Modular',
        safety: 'SLI (Safe Load Indicator) & Anti-Two Block',
      },
      description: 'Engineered for massive industrial erections, wind turbine component placement, chemical column lifts, and heavy bridge girder installations.',
    },
    {
      id: 2,
      name: '100 Ton Telescopic Hydraulic Crane',
      category: 'telescopic',
      capacity: '100 Tons',
      boomLength: '52 Meters Telescopic',
      radius: 'Up to 44 Meters',
      image: '/images/crane_hydraulic.png',
      tag: 'Most Popular',
      specs: {
        engine: 'Heavy Duty Diesel Engine',
        drive: '8x6 Heavy Off-Road Chassis',
        outrigger: 'Full Spread Hydraulic Outriggers',
        safety: 'Automatic Overload Cut-off',
      },
      description: 'Versatile, rapid-mobilization hydraulic crane ideal for factory structural steel erection, industrial plant maintenance, and precast concrete placement.',
    },
    {
      id: 3,
      name: '150 Ton Heavy Duty Crawler Crane',
      category: 'crawler',
      capacity: '150 Tons',
      boomLength: '73 Meters Lattice Boom',
      radius: 'Up to 54 Meters',
      image: '/images/crane_crawler.png',
      tag: 'Maximum Stability',
      specs: {
        track: 'Extendable Crawler Tracks',
        boom: 'High-Tensile Tubular Lattice Boom',
        winch: 'Dual Heavy Load Winches',
        terrain: 'Soft Ground & Unpaved Construction Sites',
      },
      description: 'Built for heavy foundation work, refinery column erections, power plant structural steel assembly, and long-duration industrial construction.',
    },
    {
      id: 4,
      name: '50 Ton Rough Terrain Hydraulic Crane',
      category: 'telescopic',
      capacity: '50 Tons',
      boomLength: '38 Meters Main Boom',
      radius: 'Up to 32 Meters',
      image: '/images/crane_hydraulic.png',
      tag: 'Compact & Agile',
      specs: {
        steering: '4-Wheel Crab Steering',
        clearance: 'High Ground Clearance',
        outrigger: 'X-Pattern Hydraulic Outriggers',
        mobility: 'Tight Space & Narrow Site Access',
      },
      description: 'Perfect for confined job sites, city infrastructure, warehouse steel frame assembly, and quick day-rate rental assignments.',
    },
    {
      id: 5,
      name: '75 Ton Telescopic Hydraulic Mobile Crane',
      category: 'telescopic',
      capacity: '75 Tons',
      boomLength: '45 Meters Telescopic',
      radius: 'Up to 38 Meters',
      image: '/images/hero_crane.png',
      tag: 'High Demand',
      specs: {
        chassis: '4-Axle Heavy Carrier',
        telematics: 'Digital Load Load-Moment Indicator',
        deployTime: 'Under 30 Mins Setup',
        safety: 'Anemometer Wind Speed Monitor',
      },
      description: 'Ideal for metro rail construction, overhead crane installations, heavy HVAC rooftop units, and industrial silo positioning.',
    },
    {
      id: 6,
      name: 'Heavy Duty Rigging & Lifting Tackle Gear',
      category: 'rigging',
      capacity: 'Up to 300 Tons',
      boomLength: 'Spreader Bars & Modular Slings',
      radius: 'Custom Configuration',
      image: '/images/project_erection.png',
      tag: 'Complete Rigging Package',
      specs: {
        slings: 'Multi-Leg Steel Wire Rope & Webbing Slings',
        shackles: 'Bow Shackles 5T to 150T Rated',
        beams: 'Modular Spreader Beams & Equalizers',
        cert: 'Proof Load Tested & Certified',
      },
      description: 'Comprehensive heavy lifting accessories certified to Indian & International Safety Standards for complex multi-crane tandem lifts.',
    },
  ];

  const filteredFleet = activeCategory === 'all'
    ? fleetData
    : fleetData.filter(item => item.category === activeCategory);

  return (
    <section id="fleet" className="py-24 bg-[#121418] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-semibold text-[#FFB800] uppercase tracking-wider">
            <Truck className="w-4 h-4" />
            <span>Heavy Machinery Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            FLEET & <span className="text-[#FFB800]">EQUIPMENT PORTFOLIO</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            From agile 20-ton hydraulic mobile cranes to 250+ ton heavy-duty all-terrain and crawler cranes, our fleet is fully certified, meticulously maintained, and ready for immediate deployment.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#FFB800] text-black shadow-lg shadow-[#FFB800]/20 scale-105'
                  : 'bg-[#1A1D24] text-gray-300 hover:text-white border border-gray-800 hover:border-gray-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFleet.map((crane) => (
            <div
              key={crane.id}
              className="bg-[#1A1D24] rounded-2xl border border-gray-800/80 hover:border-[#FFB800]/60 transition-all duration-300 overflow-hidden flex flex-col group yellow-glow-hover"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-gray-900">
                <img
                  src={crane.image}
                  alt={crane.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-transparent to-transparent"></div>
                
                {/* Tag */}
                <div className="absolute top-3 left-3 bg-[#FFB800] text-black text-[11px] font-black uppercase px-3 py-1 rounded-md tracking-wider shadow-md">
                  {crane.tag}
                </div>

                {/* Tonnage Badge */}
                <div className="absolute bottom-3 right-3 bg-[#121418]/90 text-white border border-[#FFB800]/40 px-3 py-1 rounded-lg text-sm font-black font-['Teko'] tracking-wide">
                  CAPACITY: <span className="text-[#FFB800]">{crane.capacity}</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-[#FFB800] transition-colors leading-snug">
                    {crane.name}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {crane.description}
                  </p>
                </div>

                {/* Key Quick Specs */}
                <div className="grid grid-cols-2 gap-2 text-xs py-3 border-y border-gray-800">
                  <div className="bg-[#121418] p-2.5 rounded-lg border border-gray-800/60">
                    <span className="text-gray-500 block text-[10px] uppercase font-semibold">Boom Reach</span>
                    <span className="text-gray-200 font-bold">{crane.boomLength}</span>
                  </div>
                  <div className="bg-[#121418] p-2.5 rounded-lg border border-gray-800/60">
                    <span className="text-gray-500 block text-[10px] uppercase font-semibold">Max Radius</span>
                    <span className="text-gray-200 font-bold">{crane.radius}</span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center gap-3 pt-1">
                  <button
                    onClick={() => setSelectedCrane(crane)}
                    className="flex-1 bg-[#121418] hover:bg-[#252A36] text-gray-200 border border-gray-700 hover:border-[#FFB800] text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <Info className="w-3.5 h-3.5 text-[#FFB800]" />
                    <span>View Full Specs</span>
                  </button>

                  <a
                    href={`https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20want%20to%20rent%20the%20${encodeURIComponent(crane.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 transition-all shadow-md"
                  >
                    <span>Rent Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Detailed Crane Specs */}
        {selectedCrane && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div className="bg-[#1A1D24] border border-gray-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl">
              <button
                onClick={() => setSelectedCrane(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FFB800] text-black font-black flex items-center justify-center text-xl shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-[#FFB800] tracking-wider">
                    Equipment Specification Sheet
                  </span>
                  <h3 className="text-2xl font-black text-white uppercase font-['Teko'] leading-none mt-0.5">
                    {selectedCrane.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed border-b border-gray-800 pb-4">
                {selectedCrane.description}
              </p>

              {/* Technical Specifications List */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  Technical Specifications:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#121418] p-3 rounded-lg border border-gray-800">
                    <span className="text-gray-500 block text-[10px]">Rated Tonnage Capacity:</span>
                    <span className="text-[#FFB800] font-black text-sm">{selectedCrane.capacity}</span>
                  </div>
                  <div className="bg-[#121418] p-3 rounded-lg border border-gray-800">
                    <span className="text-gray-500 block text-[10px]">Max Boom Elevation / Length:</span>
                    <span className="text-white font-bold">{selectedCrane.boomLength}</span>
                  </div>
                  <div className="bg-[#121418] p-3 rounded-lg border border-gray-800">
                    <span className="text-gray-500 block text-[10px]">Max Working Radius:</span>
                    <span className="text-white font-bold">{selectedCrane.radius}</span>
                  </div>
                  {Object.entries(selectedCrane.specs).map(([key, val]) => (
                    <div key={key} className="bg-[#121418] p-3 rounded-lg border border-gray-800 capitalize">
                      <span className="text-gray-500 block text-[10px]">{key}:</span>
                      <span className="text-gray-200 font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal CTAs */}
              <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:+919866273352`}
                  className="flex-1 bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  Call Hotline +91 9866273352
                </a>
                <a
                  href={`https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20am%20interested%20in%20renting%20the%20${encodeURIComponent(selectedCrane.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-colors"
                >
                  Request WhatsApp Quote
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
