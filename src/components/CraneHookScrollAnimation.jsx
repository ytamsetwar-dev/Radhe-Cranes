import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUp, HardHat, Activity, Compass, Gauge } from 'lucide-react';

export default function CraneHookScrollAnimation() {
  const [scrollDir, setScrollDir] = useState('idle');
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const [hudOpen, setHudOpen] = useState(true);
  const [currentDepth, setCurrentDepth] = useState(5.0);
  const [cablePercentage, setCablePercentage] = useState(0);

  // Framer motion scroll progress hook
  const { scrollYProgress, scrollY } = useScroll();

  // Smooth spring physics for fluid movement of crane hook
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Transform scroll progress (0 to 1) into vertical percentage position (8% to 85% of window height)
  const hookYPercent = useTransform(smoothProgress, [0, 1], ['8%', '85%']);
  const pulleyRotation = useTransform(smoothProgress, [0, 1], [0, 1440]);

  useEffect(() => {
    let lastY = window.scrollY;
    let timeoutId;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastY;
      const speed = Math.min(Math.abs(diff), 50);

      if (diff > 2) {
        setScrollDir('down');
      } else if (diff < -2) {
        setScrollDir('up');
      }

      setScrollSpeed(speed);
      lastY = currentY;

      // Calculate depth and percentage
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = Math.round((currentY / (maxScroll || 1)) * 100);
      const depth = (5 + (pct / 100) * 60).toFixed(1);
      
      setCablePercentage(pct);
      setCurrentDepth(depth);

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setScrollDir('idle');
        setScrollSpeed(0);
      }, 250);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="fixed top-0 right-2 sm:right-6 bottom-0 w-24 sm:w-36 z-40 pointer-events-none select-none flex flex-col items-center">
      
      {/* Top Crane Jib Boom Frame (Fixed at top right) */}
      <div className="absolute top-0 right-0 left-0 h-28 pointer-events-auto">
        <svg viewBox="0 0 140 90" className="w-full h-full filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
          {/* Steel Truss Boom */}
          <path d="M 0 10 L 140 10 L 120 40 L 0 40 Z" fill="#1A1D24" stroke="#FFB800" strokeWidth="2.5" />
          <path d="M 0 10 L 20 40 M 40 10 L 60 40 M 80 10 L 100 40 M 120 10 L 140 10" stroke="#FFB800" strokeWidth="1.5" strokeDasharray="3 3" />
          
          {/* Pulley Assembly Housing */}
          <rect x="50" y="32" width="40" height="24" rx="4" fill="#0D0E11" stroke="#FFB800" strokeWidth="2" />
          
          {/* Animated Wheel Pulley */}
          <g transform="translate(70, 44)">
            <circle r="10" fill="#FFB800" stroke="#121418" strokeWidth="3" />
            <motion.g style={{ rotate: pulleyRotation }}>
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#121418" strokeWidth="2" />
              <line x1="0" y1="-8" x2="0" y2="8" stroke="#121418" strokeWidth="2" />
            </motion.g>
          </g>

          {/* Charanjit Transport Company Yellow Hazard Stripe Accent */}
          <rect x="0" y="40" width="140" height="6" fill="#FFB800" />
        </svg>

        {/* Small Charanjit Transport Company Tag */}
        <div className="absolute top-2 right-2 bg-black/90 text-[#FFB800] text-[9px] font-black tracking-widest px-2 py-0.5 rounded border border-[#FFB800]/40 uppercase shadow">
          CHARANJIT HOIST
        </div>
      </div>

      {/* Dynamic Cable Reel dropping from Pulley (x=70px equivalent) */}
      <div className="absolute top-11 bottom-0 w-full flex justify-center">
        {/* Steel Wire Rope Texture */}
        <div className="w-[3px] bg-gradient-to-b from-[#FFB800] via-gray-300 to-[#FFB800] h-full shadow-[0_0_8px_rgba(255,184,0,0.6)] opacity-90"></div>
      </div>

      {/* SCROLL-DRIVEN MOVING HOOK BLOCK */}
      <motion.div
        className="absolute w-24 sm:w-32 left-1/2 -translate-x-1/2 pointer-events-auto cursor-pointer"
        style={{ top: hookYPercent }}
        onClick={() => setHudOpen(!hudOpen)}
      >
        {/* Crane Hook Block SVG */}
        <div className="relative group">
          
          {/* Sway Motion on scroll speed */}
          <motion.div
            animate={{
              rotate: scrollDir === 'down' ? 1.5 : scrollDir === 'up' ? -1.5 : 0,
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 10 }}
          >
            <svg viewBox="0 0 100 120" className="w-full h-auto filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.9)]">
              {/* Cable Attachment Shackles */}
              <rect x="46" y="0" width="8" height="15" fill="#94A3B8" rx="2" />
              <circle cx="50" cy="15" r="5" fill="#475569" stroke="#FFB800" strokeWidth="1.5" />

              {/* Main Sheave Block / Weight Housing */}
              <path d="M 25 22 L 75 22 L 68 65 L 32 65 Z" fill="#1E293B" stroke="#FFB800" strokeWidth="3" />
              
              {/* Caution Hazard Stripes on Hook Block */}
              <polygon points="30,26 42,26 34,60 27,60" fill="#FFB800" />
              <polygon points="46,26 58,26 50,60 41,60" fill="#FFB800" />
              <polygon points="62,26 72,26 64,60 56,60" fill="#FFB800" />

              {/* Hook Capacity Badge Tag */}
              <rect x="36" y="38" width="28" height="14" rx="3" fill="#000000" stroke="#FFB800" strokeWidth="1" />
              <text x="50" y="48" fill="#FFB800" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
                500T
              </text>

              {/* Heavy Forged Steel Hook Shank & Curve */}
              <path 
                d="M 50 65 L 50 78 C 50 92, 30 96, 30 82 C 30 72, 42 72, 42 78 C 42 85, 56 82, 56 70 Z" 
                fill="#FFB800" 
                stroke="#000000" 
                strokeWidth="2" 
              />

              {/* Hook Latch Safety Clip */}
              <line x1="50" y1="67" x2="38" y2="79" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="50" cy="67" r="2" fill="#E2E8F0" />
            </svg>
          </motion.div>

          {/* Dynamic Scroll Direction Indicator Tag beside Hook */}
          <div className="absolute -left-20 top-6 bg-[#0D0E11]/95 text-white text-[10px] font-bold px-2 py-1 rounded-md border border-[#FFB800] shadow-xl flex items-center gap-1 backdrop-blur-md">
            {scrollDir === 'down' ? (
              <>
                <ArrowDown className="w-3 h-3 text-[#FFB800] animate-bounce" />
                <span className="text-[#FFB800]">LOWERING</span>
              </>
            ) : scrollDir === 'up' ? (
              <>
                <ArrowUp className="w-3 h-3 text-emerald-400 animate-bounce" />
                <span className="text-emerald-400">RETRACTING</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-[#FFB800] animate-pulse"></div>
                <span className="text-gray-300">{currentDepth}m</span>
              </>
            )}
          </div>

        </div>
      </motion.div>

      {/* CHARANJIT TRANSPORT COMPANY SCROLL HUD DASHBOARD WIDGET (Bottom Right) */}
      <div className="absolute bottom-6 right-0 pointer-events-auto">
        {hudOpen ? (
          <div className="bg-[#0D0E11]/95 backdrop-blur-xl border border-[#FFB800]/60 p-3 rounded-2xl shadow-2xl text-white w-48 space-y-2 text-xs font-sans animate-fadeIn">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-800 pb-1.5">
              <div className="flex items-center gap-1.5 font-bold text-[#FFB800] text-[11px] uppercase tracking-wider">
                <Gauge className="w-3.5 h-3.5" />
                <span>Charanjit Transport Company HUD</span>
              </div>
              <button 
                onClick={() => setHudOpen(false)}
                className="text-gray-400 hover:text-white text-xs px-1"
                title="Minimize HUD"
              >
                ✕
              </button>
            </div>

            {/* Readouts */}
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="bg-[#181B22] p-1.5 rounded-lg border border-gray-800">
                <span className="text-gray-400 block text-[9px]">Hook Elevation</span>
                <span className="text-[#FFB800] font-mono font-bold text-xs">
                  {currentDepth} m
                </span>
              </div>
              <div className="bg-[#181B22] p-1.5 rounded-lg border border-gray-800">
                <span className="text-gray-400 block text-[9px]">Cable Extended</span>
                <span className="text-white font-mono font-bold text-xs">
                  {cablePercentage}%
                </span>
              </div>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center justify-between bg-[#181B22] p-1.5 rounded-lg border border-gray-800 text-[10px]">
              <span className="text-gray-400">Hoist State:</span>
              <span className={`font-bold uppercase ${
                scrollDir === 'down' ? 'text-[#FFB800]' : scrollDir === 'up' ? 'text-emerald-400' : 'text-gray-300'
              }`}>
                {scrollDir === 'down' ? 'Lowering Hook' : scrollDir === 'up' ? 'Hoisting Hook' : 'Hook Secured'}
              </span>
            </div>

            <p className="text-[9px] text-gray-400 text-center italic">
              Scroll page to operate Charanjit Transport Company hook
            </p>
          </div>
        ) : (
          <button
            onClick={() => setHudOpen(true)}
            className="bg-[#1A1D24] text-[#FFB800] border border-[#FFB800] p-2.5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
            title="Open Crane Hook Telemetry HUD"
          >
            <Gauge className="w-5 h-5" />
          </button>
        )}
      </div>

    </div>
  );
}
