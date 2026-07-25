import React, { useState } from 'react';
import { Calculator, ShieldAlert, CheckCircle, ArrowRight, Zap, RefreshCw, HardHat } from 'lucide-react';

export default function EstimatorCalculator() {
  const [weight, setWeight] = useState(25);
  const [radius, setRadius] = useState(15);
  const [height, setHeight] = useState(25);
  const [jobType, setJobType] = useState('Structural Steel Erection');

  // Recommendation engine logic
  const calculateRecommendation = () => {
    // Safety Factor multiplier of 1.35x based on radius leverage
    const leverageFactor = 1 + (radius / 25) * 0.45;
    const requiredCapacity = Math.round(weight * leverageFactor * 1.35);

    let crane = '';
    let category = '';
    let description = '';

    if (requiredCapacity <= 30) {
      crane = '20T - 30T Telescopic Hydraulic Mobile Crane';
      category = 'Light/Medium Industrial Duty';
      description = 'Suitable for standard structural steel erection, factory roof trusses, and generator placement.';
    } else if (requiredCapacity <= 65) {
      crane = '50T - 75T Telescopic Hydraulic Crane';
      category = 'Medium Heavy Duty';
      description = 'Ideal for medium plant machinery positioning, precast concrete beams, and high-reach roof HVAC units.';
    } else if (requiredCapacity <= 120) {
      crane = '100T - 120T Heavy Hydraulic All-Terrain Crane';
      category = 'Heavy Industrial Erection';
      description = 'Recommended for heavy refinery vessels, bridge girder placement, and high-rise structural assembly.';
    } else if (requiredCapacity <= 180) {
      crane = '150T Lattice Boom Crawler / Hydraulic Crane';
      category = 'Extra Heavy Duty';
      description = 'Engineered for long-duration heavy foundation work, cement kiln sections, and heavy metro infrastructure.';
    } else {
      crane = '250T+ Heavy Duty All-Terrain Mobile Crane';
      category = 'Super Heavy Duty / Tandem Lift';
      description = 'Maximum power capacity for giant industrial column placement, windmill turbine assembly, and power plant boilers.';
    }

    return { requiredCapacity, crane, category, description };
  };

  const recommendation = calculateRecommendation();

  const handleWhatsAppQuote = () => {
    const text = `Hi Heavy Erection Works, I calculated a rental estimate on your website:
- Job Type: ${jobType}
- Estimated Weight: ${weight} Tons
- Lift Radius: ${radius} Meters
- Lift Height: ${height} Meters
- Recommended Crane: ${recommendation.crane}
Please provide an instant formal quote and availability for Secunderabad/Hyderabad region.`;

    window.open(`https://wa.me/919866273352?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="calculator" className="py-24 bg-[#0D0E11] relative border-y border-gray-800/80">
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-semibold text-[#FFB800] uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Interactive Engineering Tool</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            CRANE TONNAGE & <span className="text-[#FFB800]">LOAD ESTIMATOR</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Select your load weight, working radius, and lift height below to determine the recommended crane capacity for your site.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Controls Panel */}
          <div className="lg:col-span-7 bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-8 glass-panel shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div className="flex items-center gap-2 font-bold text-white uppercase text-sm">
                <HardHat className="w-5 h-5 text-[#FFB800]" />
                <span>Job Site Lift Parameters</span>
              </div>
              <span className="text-xs text-gray-400 bg-[#121418] px-3 py-1 rounded-full border border-gray-800">
                1.35x Safety Factor Applied
              </span>
            </div>

            {/* Job Type Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Operation / Erection Type
              </label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors font-medium"
              >
                <option value="Structural Steel Erection">Structural Steel Frame Erection</option>
                <option value="Industrial Plant Machinery">Heavy Factory Machinery Placement</option>
                <option value="Bridge & Highway Girder">Bridge & Highway Girder Launching</option>
                <option value="Windmill & Power Generator">Windmill / Boiler Component Lift</option>
                <option value="Refinery & Chemical Vessel">Refinery Chemical Vessel Placement</option>
                <option value="Precast Concrete & Silos">Precast Concrete & Storage Silos</option>
              </select>
            </div>

            {/* Slider 1: Weight */}
            <div className="space-y-3 bg-[#121418] p-4 rounded-xl border border-gray-800/80">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-300 uppercase">Estimated Load Weight</span>
                <span className="text-[#FFB800] font-mono text-base">{weight} TONS</span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>5 Tons</span>
                <span>100 Tons</span>
                <span>200+ Tons</span>
              </div>
            </div>

            {/* Slider 2: Working Radius */}
            <div className="space-y-3 bg-[#121418] p-4 rounded-xl border border-gray-800/80">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-300 uppercase">Maximum Radius / Distance</span>
                <span className="text-[#FFB800] font-mono text-base">{radius} METERS</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="1"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>5 Meters</span>
                <span>30 Meters</span>
                <span>60 Meters</span>
              </div>
            </div>

            {/* Slider 3: Height */}
            <div className="space-y-3 bg-[#121418] p-4 rounded-xl border border-gray-800/80">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-300 uppercase">Lift Height / Boom Elevation</span>
                <span className="text-[#FFB800] font-mono text-base">{height} METERS</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                step="2"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>10 Meters</span>
                <span>45 Meters</span>
                <span>80 Meters</span>
              </div>
            </div>

          </div>

          {/* Right Recommendation Result Card */}
          <div className="lg:col-span-5 bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-[#FFB800]/50 space-y-6 relative overflow-hidden yellow-glow">
            
            <div className="hazard-stripe h-2 rounded-full w-full"></div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase text-[#FFB800] tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 fill-current" />
                <span>Recommended Crane Tonnage</span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white uppercase font-['Teko'] leading-none">
                {recommendation.crane}
              </h3>
              <p className="text-xs font-semibold text-amber-400">
                Category: {recommendation.category}
              </p>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-3 py-2">
              <div className="bg-[#121418] p-3 rounded-xl border border-gray-800">
                <span className="text-gray-500 block text-[10px] uppercase">Safety Duty Load</span>
                <span className="text-2xl font-black text-white font-['Teko']">
                  ~{recommendation.requiredCapacity} Tons
                </span>
              </div>
              <div className="bg-[#121418] p-3 rounded-xl border border-gray-800">
                <span className="text-gray-500 block text-[10px] uppercase">Max Boom Required</span>
                <span className="text-2xl font-black text-[#FFB800] font-['Teko']">
                  ~{Math.round(height * 1.15)} m
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed bg-[#121418]/60 p-3 rounded-xl border border-gray-800/60">
              {recommendation.description}
            </p>

            {/* Safety Notice */}
            <div className="flex items-start gap-2.5 text-[11px] text-gray-400 bg-amber-950/20 p-3 rounded-xl border border-amber-900/40">
              <ShieldAlert className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <span>
                Final crane selection will be confirmed after on-site ground bearing pressure calculation and rigger visual inspection.
              </span>
            </div>

            {/* Action CTA Button */}
            <button
              onClick={handleWhatsAppQuote}
              className="w-full bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-4 rounded-xl text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-xl shadow-[#FFB800]/25"
            >
              <span>SEND ESTIMATE TO WHATSAPP</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
