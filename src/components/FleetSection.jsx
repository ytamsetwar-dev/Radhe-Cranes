import React, { useState } from 'react';
import { Truck, ShieldCheck, ArrowUpRight, Check, Info, Phone, X, SlidersHorizontal } from 'lucide-react';

export default function FleetSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCrane, setSelectedCrane] = useState(null);

  const categories = [
    { id: 'all', name: 'All Equipment' },
    { id: 'telescopic', name: 'Hydraulic Telescopic (10T - 250T+)' },
    { id: 'crawler', name: 'Heavy Crawler Cranes (50T - 500T)' },
    { id: 'mobile', name: 'Truck Mounted & Farana' },
    { id: 'rigging', name: 'Heavy Rigging Gear' },
  ];

  const fleetData = [
    {
      id: 1,
      name: '500 Ton Heavy Lattice Crawler Crane',
      category: 'crawler',
      capacity: '500 Tons',
      boomLength: '120 Meters Main Boom + Luffing Jib',
      radius: 'Up to 90 Meters',
      image: '/images/hero_crane.png',
      tag: 'Super Heavy Master',
      specs: {
        engine: 'High Horsepower Industrial Engine',
        drive: 'Heavy Extendable Crawler Tracks',
        counterweight: '160 Tons Modular',
        safety: 'Advanced Computerized SLI & Anemometer',
      },
      description: 'The ultimate heavy lift machine for power plant boilers, refinery columns, cement plant kilns, and massive bridge girder launches in Delhi region.',
    },
    {
      id: 2,
      name: '250 Ton All-Terrain Hydraulic Crane',
      category: 'telescopic',
      capacity: '250 Tons',
      boomLength: '80 Meters Main Boom + Fly Jib',
      radius: 'Up to 68 Meters',
      image: '/images/crane_hydraulic.png',
      tag: 'High Reach Specialist',
      specs: {
        engine: 'High Power Turbo Diesel',
        drive: '10x8x10 All-Wheel Steering',
        counterweight: '80 Tons Modular',
        safety: 'Safe Load Indicator & Anti-Two Block',
      },
      description: 'Engineered for massive industrial erections, wind turbine component placement, chemical column lifts, and heavy infrastructure assembly.',
    },
    {
      id: 3,
      name: '100 Ton Telescopic Hydraulic Crane',
      category: 'telescopic',
      capacity: '100 Tons',
      boomLength: '52 Meters Telescopic',
      radius: 'Up to 44 Meters',
      image: '/images/hero_crane.png',
      tag: 'Most Popular Delhi Fleet',
      specs: {
        engine: 'Heavy Duty Diesel Engine',
        drive: '8x6 Off-Road Chassis',
        outrigger: 'Full Spread Hydraulic Outriggers',
        safety: 'Automatic Overload Cut-off',
      },
      description: 'Versatile, rapid-mobilization hydraulic crane ideal for factory structural steel erection, industrial plant maintenance, and precast concrete placement.',
    },
    {
      id: 4,
      name: '150 Ton Heavy Duty Crawler Crane',
      category: 'crawler',
      capacity: '150 Tons',
      boomLength: '73 Meters Lattice Boom',
      radius: 'Up to 54 Meters',
      image: '/images/crane_crawler.png',
      tag: 'Maximum Stability',
      specs: {
        track: 'Extendable Crawler Tracks',
        engine: 'Turbo Diesel Heavy Duty',
        winch: 'Dual Heavy Hoist Drums',
        safety: 'Load Moment Indicator',
      },
      description: 'Heavy duty lattice crawler designed for high-tonnage continuous foundation work, steel plant erection, and long-term site lifting.',
    },
    {
      id: 5,
      name: '50 Ton Hydraulic Mobile Crane',
      category: 'telescopic',
      capacity: '50 Tons',
      boomLength: '40 Meters Telescopic',
      radius: 'Up to 34 Meters',
      image: '/images/crane_hydraulic.png',
      tag: 'Rapid Site Mobilization',
      specs: {
        chassis: '4x4 All Terrain Drive',
        steering: 'Crab & 4-Wheel Steering',
        speed: 'Road Legal High Travel Speed',
        safety: 'Electronic Load Display',
      },
      description: 'Ideal for fast dispatch across MIDC Butibori and Hingna industrial zones for machinery loading, un-loading, transformer placing, and shed erection.',
    },
    {
      id: 6,
      name: '25 Ton Farana / Hydra Pick & Carry Crane',
      category: 'mobile',
      capacity: '25 Tons',
      boomLength: '20.5 Meters Heavy Duty Boom',
      radius: 'Up to 16 Meters',
      image: '/images/hero_crane.png',
      tag: 'Industrial Workhorse',
      specs: {
        type: 'Heavy Duty Pick & Carry Hydra',
        steering: 'Articulated Hydraulic Steering',
        brakes: 'Air Assisted Hydraulic Brakes',
        safety: 'Overload Alarm System',
      },
      description: 'Essential pick-and-carry crane for workshop shifting, internal factory movement, loading/unloading container freight, and tight space maneuvering.',
    },
    {
      id: 7,
      name: 'Heavy Duty Multi-Axle Hydraulic Trailer',
      category: 'rigging',
      capacity: '120+ Tons',
      boomLength: 'Modular Axle Beds',
      radius: 'Heavy Transportation',
      image: '/images/crane_crawler.png',
      tag: 'Heavy Transportation',
      specs: {
        axles: 'Modular Hydraulic Suspension Axles',
        steering: 'All-Axle Synchronized Steering',
        deck: 'Low Bed & Semi Low Bed Options',
        safety: 'Hydraulic Leveling System',
      },
      description: 'Heavy transport logistics for oversized industrial machinery, transformers, boilers, and crane counterweight movement across Delhi.',
    },
    {
      id: 8,
      name: 'Certified Heavy Rigging & Lifting Tackle Package',
      category: 'rigging',
      capacity: 'Custom Tonnage',
      boomLength: 'High Strength Alloy Gear',
      radius: 'Precision Positioning',
      image: '/images/crane_hydraulic.png',
      tag: 'Tested Safety Gear',
      specs: {
        slings: 'Multi-Leg Wire Rope Slings up to 100T',
        shackles: 'Bow Shackles with TPI Certification',
        spreader: 'Modular Spreader Beams',
        tackles: 'Chain Pulley Blocks & Jacking Systems',
      },
      description: 'Complete heavy rigging tackle, spreader beams, hydraulic jacks, and certified rigger crews for high-precision, low-clearance industrial lifts.',
    },
  ];

  const filteredFleet = activeCategory === 'all' 
    ? fleetData 
    : fleetData.filter(item => item.category === activeCategory);

  const handleWhatsAppInquiry = (craneName) => {
    const text = `Hi Charanjit Transport Company Delhi, I am interested in renting: ${craneName}. Please provide availability and rate quote for Delhi region.`;
    window.open(`https://wa.me/919811166942?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="fleet" className="py-24 bg-[#121418] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-bold text-[#FFB800] uppercase tracking-wider">
            <Truck className="w-4 h-4" />
            <span>Heavy Machinery & Equipment</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            CHARANJIT TRANSPORT COMPANY <span className="text-[#FFB800]">RENTAL FLEET</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Our modern fleet of hydraulic telescopic cranes, heavy lattice crawler cranes, and transport trailers undergo rigorous Third-Party Inspection (TPI) for maximum safety and reliability.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#FFB800] text-black shadow-lg shadow-[#FFB800]/25 scale-105'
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
              className="bg-[#1A1D24] rounded-2xl border border-gray-800/80 overflow-hidden hover:border-[#FFB800]/60 transition-all duration-300 flex flex-col group hover:-translate-y-1.5 shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-[#0A0B0E]">
                <img
                  src={crane.image}
                  alt={crane.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-transparent to-transparent"></div>
                
                {/* Tag Badge */}
                <div className="absolute top-4 left-4 bg-[#FFB800] text-black text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                  {crane.tag}
                </div>

                {/* Capacity Overlay */}
                <div className="absolute bottom-4 right-4 bg-[#0D0E11]/90 backdrop-blur-md text-[#FFB800] px-3.5 py-1.5 rounded-xl border border-[#FFB800]/40 font-black font-['Teko'] text-xl">
                  {crane.capacity}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase font-['Teko'] group-hover:text-[#FFB800] transition-colors leading-tight">
                    {crane.name}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {crane.description}
                  </p>
                </div>

                {/* Specs Pill Summary */}
                <div className="bg-[#121418] p-3 rounded-xl border border-gray-800/80 space-y-1.5 text-xs text-gray-300">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">Boom Reach:</span>
                    <span className="font-bold text-white">{crane.boomLength}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">Working Radius:</span>
                    <span className="font-bold text-[#FFB800]">{crane.radius}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedCrane(crane)}
                    className="bg-[#121418] hover:bg-[#252A36] text-gray-200 border border-gray-700 hover:border-[#FFB800] font-bold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1"
                  >
                    <Info className="w-3.5 h-3.5 text-[#FFB800]" />
                    <span>View Specs</span>
                  </button>

                  <button
                    onClick={() => handleWhatsAppInquiry(crane.name)}
                    className="bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1 shadow-md"
                  >
                    <span>Get Rate</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Modal for Detailed Crane Specs */}
        {selectedCrane && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div className="bg-[#1A1D24] border border-[#FFB800]/50 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl yellow-glow">
              
              <button
                onClick={() => setSelectedCrane(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-[#121418] p-2 rounded-full border border-gray-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                  Charanjit Transport Company Fleet Specs
                </span>
                <h3 className="text-3xl font-extrabold text-white uppercase font-['Teko']">
                  {selectedCrane.name}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-[#121418] p-4 rounded-xl border border-gray-800 text-xs">
                <div>
                  <span className="text-gray-500 block text-[10px] uppercase">Lifting Capacity</span>
                  <span className="text-xl font-bold text-[#FFB800] font-['Teko']">{selectedCrane.capacity}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px] uppercase">Boom Extension</span>
                  <span className="text-xl font-bold text-white font-['Teko']">{selectedCrane.boomLength}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Teko']">
                  Technical Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {Object.entries(selectedCrane.specs).map(([key, val]) => (
                    <div key={key} className="bg-[#121418] p-3 rounded-lg border border-gray-800">
                      <span className="text-gray-400 capitalize block text-[10px]">{key}:</span>
                      <span className="text-gray-200 font-semibold">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed bg-[#121418]/60 p-4 rounded-xl border border-gray-800">
                {selectedCrane.description}
              </p>

              {/* Modal Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                <a
                  href="tel:+919811166942"
                  className="bg-[#121418] hover:bg-[#252A36] text-[#FFB800] border border-[#FFB800]/40 font-bold py-3 rounded-xl text-xs uppercase flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call 93211 0139
                </a>
                <a
                  href="tel:+919811166942"
                  className="bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-3 rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  Call 96194 44055
                </a>
                <a
                  href="tel:+919953405537"
                  className="bg-[#121418] hover:bg-[#252A36] text-white border border-gray-700 font-bold py-3 rounded-xl text-xs uppercase flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FFB800]" />
                  Call 99200 86069
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
