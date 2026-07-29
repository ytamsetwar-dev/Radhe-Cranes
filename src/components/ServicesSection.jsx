import React from 'react';
import { Layers, ShieldCheck, Cpu, Anchor, Wrench, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Layers,
      title: 'Heavy Crane Rental Services',
      description: 'Short-term and long-term rental of 10T to 500T+ hydraulic telescopic mobile cranes and lattice boom crawler cranes with certified operators in Nagpur.',
      bullets: ['Flexible Daily, Weekly & Monthly Rates', '1-Hour Rapid Mobilization in Nagpur & MIDC', 'TPI Certified Machinery & Riggers'],
    },
    {
      icon: Anchor,
      title: 'Industrial Structural Steel Erection',
      description: 'Precision alignment, positioning, and erection of steel factory frames, warehouse trusses, pipe racks, and heavy industrial sheds.',
      bullets: ['High-Altitude Precision Alignment', 'On-Site Heavy Lift Rigging Support', 'Zero-Damage Load Handling'],
    },
    {
      icon: Cpu,
      title: 'Factory Machinery Relocation & Shift',
      description: 'Specialized indoor and outdoor placement of heavy CNC machines, press units, industrial boilers, and heavy plant equipment in MIDC Butibori & Hingna.',
      bullets: ['Heavy Duty Jacking & Skidding Systems', 'Sub-Millimeter Precision Positioning', 'Confined Space Engineering'],
    },
    {
      icon: ShieldCheck,
      title: 'Windmill & Power Plant Assembly',
      description: 'Tandem lifting and high-reach erection of wind turbine nacelles, tower sections, heavy electrical generator transformers, and boilers.',
      bullets: ['Heavy Tandem Lift Management', 'High Wind & Elevation Safety Checks', 'Turnkey Rigging Solutions'],
    },
    {
      icon: Wrench,
      title: 'Bridge & Highway Girder Launching',
      description: 'Heavy highway overpass girder placement, flyover section erections, and elevated Nagpur metro rail beam positionings.',
      bullets: ['Nighttime Operations Capability', 'Traffic Diversion & Site Logistics', 'Multi-Crane Tandem Coordination'],
    },
    {
      icon: Layers,
      title: 'Refinery & Plant Maintenance Shutdowns',
      description: 'Rapid turnaround lifting support during scheduled industrial plant shutdowns, chemical column overhauls, and heavy tank positioning.',
      bullets: ['24/7 Continuous Crew Availability', 'Strict Safety RAMS Compliance', 'On-Site Technical Rigging Supervisor'],
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#121418] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-bold text-[#FFB800] uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>Radhe Cranes Core Capabilities</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            OUR CORE <span className="text-[#FFB800]">SPECIALIZATIONS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Delivering safe, efficient, and heavy engineering lifting solutions for industrial projects across Nagpur, MIDC Butibori, Hingna, and Maharashtra.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="bg-[#1A1D24] p-8 rounded-2xl border border-gray-800/80 hover:border-[#FFB800]/60 transition-all duration-300 flex flex-col justify-between group yellow-glow-hover relative overflow-hidden"
              >
                <div className="space-y-6">
                  {/* Icon & Number */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-xl bg-[#121418] border border-gray-800 text-[#FFB800] flex items-center justify-center group-hover:bg-[#FFB800] group-hover:text-black transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-black text-gray-700 font-['Teko'] group-hover:text-[#FFB800] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold text-white uppercase font-['Teko'] group-hover:text-[#FFB800] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullets */}
                  <div className="space-y-2 pt-2 border-t border-gray-800/60">
                    {service.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Link CTA */}
                <div className="pt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFB800] hover:text-white uppercase tracking-wider transition-colors"
                  >
                    <span>Inquire For Nagpur Site</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
