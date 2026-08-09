import React from 'react';
import { ShieldCheck, Award, FileCheck2, UserCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function SafetySection() {
  const safetyPillars = [
    {
      icon: ShieldCheck,
      title: '100% Zero-Accident Safety Record',
      description: 'Our top priority is zero harm to personnel and property. All lifts follow rigorous international LOLER & Indian Factories Act safety standards in Delhi.',
    },
    {
      icon: FileCheck2,
      title: 'Third-Party Inspection (TPI) Certified',
      description: 'Every crane in the Charanjit Transport Company fleet carries up-to-date Form-9 & TPI Load Test Certificates issued by certified competent authorities.',
    },
    {
      icon: UserCheck,
      title: 'Licensed Heavy Crane Operators',
      description: 'Operated exclusively by certified heavy machinery operators with 10+ years of active field experience in complex erection lifts.',
    },
    {
      icon: AlertTriangle,
      title: 'Comprehensive RAMS Protocol',
      description: 'Detailed Risk Assessment & Method Statements (RAMS) and ground bearing pressure checks prepared before every major lift operation.',
    },
  ];

  return (
    <section id="safety" className="py-24 bg-[#121418] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="bg-gradient-to-r from-[#1A1D24] via-[#222630] to-[#1A1D24] border border-gray-800 rounded-3xl p-8 sm:p-12 relative overflow-hidden yellow-glow">
          
          <div className="absolute top-0 right-0 hazard-stripe h-full w-4 opacity-30"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFB800]/10 border border-[#FFB800]/30 text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Charanjit Transport Company Zero Compromise Policy</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
                SAFETY FIRST. <span className="text-[#FFB800]">EVERY LIFT IN DELHI.</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                At <strong className="text-[#FFB800]">Charanjit Transport Company</strong>, safety is embedded in our engineering culture. We provide comprehensive lift plans, certified rigging gear, and continuous ground supervision to guarantee total site integrity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {safetyPillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#121418] border border-[#FFB800]/40 text-[#FFB800] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white uppercase">{pillar.title}</h3>
                        <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{pillar.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Badge Graphic */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-[#121418] rounded-2xl border border-gray-800 text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-[#FFB800]/10 border-2 border-[#FFB800] text-[#FFB800] flex items-center justify-center animate-pulse-slow">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div>
                <span className="text-3xl font-black text-white font-['Teko'] tracking-wider">100% CERTIFIED</span>
                <p className="text-xs text-gray-400 font-medium">Full TPI Inspection Compliance</p>
              </div>
              <div className="pt-2 border-t border-gray-800 w-full text-[11px] text-gray-400 space-y-1">
                <div className="flex items-center justify-center gap-1 text-emerald-400 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Form-9 Certificate Included</span>
                </div>
                <div>Anemometer Wind Limits Monitored</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
