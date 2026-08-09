import React, { useState } from 'react';
import { Calculator, ShieldAlert, CheckCircle, ArrowRight, Zap, RefreshCw, HardHat } from 'lucide-react';

export default function EstimatorCalculator() {
  const [weight, setWeight] = useState(25);
  const [radius, setRadius] = useState(15);
  const [height, setHeight] = useState(25);
  const [jobType, setJobType] = useState('Structural Steel Frame Erection');

  // Recommendation engine logic
  const calculateRecommendation = () => {
    const leverageFactor = 1 + (radius / 25) * 0.45;
    const requiredCapacity = Math.round(weight * leverageFactor * 1.35);

    let crane = '';
    let category = '';
    let description = '';

    if (requiredCapacity <= 30) {
      crane = '25T Farana / 30T Mobile Hydraulic Crane';
      category = 'Light/Medium Industrial Duty';
      description = 'Suitable for workshop machinery shifting, factory roof trusses, shed erection, and generator placement in Delhi industrial areas.';
    } else if (requiredCapacity <= 65) {
      crane = '50T - 75T Telescopic Hydraulic Mobile Crane';
      category = 'Medium Heavy Duty';
      description = 'Ideal for plant machinery positioning, precast concrete beams, transformer lifts, and high-reach roof HVAC units.';
    } else if (requiredCapacity <= 120) {
      crane = '100T - 120T Heavy Hydraulic All-Terrain Crane';
      category = 'Heavy Industrial Erection';
      description = 'Recommended for heavy refinery vessels, bridge girder placement, and high-rise structural steel assembly.';
    } else if (requiredCapacity <= 180) {
      crane = '150T Heavy Duty Crawler Crane';
      category = 'Extra Heavy Duty';
      description = 'Engineered for long-duration heavy foundation work, cement kiln sections, and heavy metro rail infrastructure.';
    } else {
      crane = '250T to 500T Heavy Duty All-Terrain / Crawler Crane';
      category = 'Super Heavy Duty / Tandem Lift';
      description = 'Maximum lifting power for power plant boilers, refinery columns, windmill turbine assembly, and mega infrastructure.';
    }

    return { requiredCapacity, crane, category, description };
  };

  const recommendation = calculateRecommendation();

  const handleWhatsAppQuote = () => {
    const text = `Hi Charanjit Transport Company Delhi, I calculated an estimate on your website:
- Job Type: ${jobType}
- Estimated Load Weight: ${weight} Tons
- Working Radius: ${radius} Meters
- Lift Height: ${height} Meters
- Recommended Crane: ${recommendation.crane}
Please provide a formal quote and crane availability for Delhi region.`;

    window.open(`https://wa.me/919811166942?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="calculator" className="py-24 bg-[#0D0E11] relative border-y border-gray-800/80">
      
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-bold text-[#FFB800] uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Interactive Engineering Tool</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            CRANE TONNAGE & <span className="text-[#FFB800]">LOAD CALCULATOR</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Specify your lift weight, distance radius, and elevation height below to get instant recommended crane tonnage for your site in Delhi.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Controls Panel */}
          <div className="lg:col-span-7 bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-8 glass-panel shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div className="flex items-center gap-2 font-bold text-white uppercase text-sm">
                <HardHat className="w-5 h-5 text-[#FFB800]" />
                <span>Delhi Site Parameters</span>
              </div>
              <span className="text-xs text-gray-300 bg-[#121418] px-3 py-1 rounded-full border border-gray-800 font-semibold">
                1.35x Leverage Factor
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
                <option value="Structural Steel Frame Erection">Structural Steel Frame Erection</option>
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
                <span className="text-[#FFB800] font-mono text-base font-extrabold">{weight} TONS</span>
              </div>
              <input
                type="range"
                min="5"
                max="300"
                step="5"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>5 Tons</span>
                <span>150 Tons</span>
                <span>300+ Tons</span>
              </div>
            </div>

            {/* Slider 2: Working Radius */}
            <div className="space-y-3 bg-[#121418] p-4 rounded-xl border border-gray-800/80">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-300 uppercase">Maximum Working Radius</span>
                <span className="text-[#FFB800] font-mono text-base font-extrabold">{radius} METERS</span>
              </div>
              <input
                type="range"
                min="5"
                max="75"
                step="1"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>5 Meters</span>
                <span>40 Meters</span>
                <span>75 Meters</span>
              </div>
            </div>

            {/* Slider 3: Height */}
            <div className="space-y-3 bg-[#121418] p-4 rounded-xl border border-gray-800/80">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-300 uppercase">Lift Height / Elevation</span>
                <span className="text-[#FFB800] font-mono text-base font-extrabold">{height} METERS</span>
              </div>
              <input
                type="range"
                min="10"
                max="110"
                step="2"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>10 Meters</span>
                <span>60 Meters</span>
                <span>110 Meters</span>
              </div>
            </div>

          </div>

          {/* Right Recommendation Result Card */}
          <div className="lg:col-span-5 bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-[#FFB800]/50 space-y-6 relative overflow-hidden yellow-glow">
            
            <div className="hazard-stripe h-2 rounded-full w-full"></div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase text-[#FFB800] tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 fill-current" />
                <span>Recommended Charanjit Transport Company</span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white uppercase font-['Teko'] leading-none pt-1">
                {recommendation.crane}
              </h3>
              <p className="text-xs font-semibold text-amber-400 pt-1">
                Category: {recommendation.category}
              </p>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-3 py-2">
              <div className="bg-[#121418] p-3.5 rounded-xl border border-gray-800">
                <span className="text-gray-500 block text-[10px] uppercase font-semibold">Safety Duty Capacity</span>
                <span className="text-2xl font-black text-white font-['Teko']">
                  ~{recommendation.requiredCapacity} Tons
                </span>
              </div>
              <div className="bg-[#121418] p-3.5 rounded-xl border border-gray-800">
                <span className="text-gray-500 block text-[10px] uppercase font-semibold">Recommended Boom</span>
                <span className="text-2xl font-black text-[#FFB800] font-['Teko']">
                  ~{Math.round(height * 1.15)} m
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed bg-[#121418]/60 p-3.5 rounded-xl border border-gray-800/60">
              {recommendation.description}
            </p>

            {/* Safety Notice */}
            <div className="flex items-start gap-2.5 text-[11px] text-gray-400 bg-amber-950/20 p-3.5 rounded-xl border border-amber-900/40">
              <ShieldAlert className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <span>
                Site engineers at Charanjit Transport Company conduct ground pressure and rigging safety checks prior to mobilization.
              </span>
            </div>

            {/* Action CTA Button */}
            <button
              onClick={handleWhatsAppQuote}
              className="w-full bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-4 rounded-xl text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-xl shadow-[#FFB800]/25"
            >
              <span>SEND CALCULATION TO WHATSAPP</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
