
import React from 'react';
import { ShieldAlert, Zap, Cpu, Scan, ArrowRight, Activity, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const ComparisonSection: React.FC = () => {
  const kernelUpgrades = [
    { 
      module: 'Methodology', 
      legacy: 'Rote Learning / Exams', 
      upgrade: 'Activity Pedagogy', 
      status: 'OPTIMIZED' 
    },
    { 
      module: 'Core Focus', 
      legacy: 'Competition / Ranks', 
      upgrade: 'Critical Mindset', 
      status: 'EVOLVED' 
    },
    { 
      module: 'Technology', 
      legacy: 'Passive Consumption', 
      upgrade: 'AI-Native Building', 
      status: 'ENABLED' 
    },
    { 
      module: 'Future Ready', 
      legacy: 'Standard Degree Path', 
      upgrade: 'Industry Integration', 
      status: 'CRITICAL' 
    },
  ];

  return (
    <section className="py-24 md:py-40 relative bg-black overflow-hidden">
      {/* Background HUD Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF]/10 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF]/10 to-transparent"></div>
        <Terminal size={400} className="absolute -right-40 top-1/2 -translate-y-1/2 text-[#00FFFF]/[0.02] -rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24 md:mb-32">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-cyan-950/20 border border-cyan-500/20 text-[#00FFFF] text-[10px] font-black uppercase tracking-[0.5em] mb-10 shadow-[0_0_20px_rgba(0,255,255,0.05)]">
            <Scan size={14} className="animate-pulse" /> EVOLUTIONARY_DIAGNOSTICS_V2
          </div>
          <h2 className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none mb-10">
            THE <span className="text-[#00FFFF] glow-cyan italic">UPGRADE.</span>
          </h2>
          <p className="text-slate-500 text-xl md:text-3xl font-bold max-w-2xl italic leading-tight">
            Overwriting legacy educational architecture with <span className="text-white">Next-Gen Kernels.</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side: The Problem (Legacy) */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-rose-500/50 mb-4 ml-6">
              <ShieldAlert size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Legacy_Faults_Found</span>
            </div>
            
            <div className="space-y-4">
              {kernelUpgrades.map((item, i) => (
                <div key={i} className="group relative bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] hover:bg-rose-500/[0.02] transition-all">
                   <div className="flex items-center justify-between">
                     <div className="space-y-1">
                        <span className="text-slate-600 text-[9px] font-black uppercase tracking-widest block">{item.module}</span>
                        <h4 className="text-xl md:text-2xl font-black text-slate-400 group-hover:text-rose-500/50 transition-colors">{item.legacy}</h4>
                     </div>
                     <Activity size={20} className="text-rose-500/20 group-hover:animate-pulse" />
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: The Solution (Edunetic) */}
          <div className="space-y-6 relative">
            {/* Connection Rays from Left to Right */}
            <div className="absolute -left-12 top-0 bottom-0 w-12 hidden lg:flex flex-col justify-around py-12">
               {[1,2,3,4].map(l => (
                 <div key={l} className="w-full h-[1px] bg-gradient-to-r from-rose-500/10 via-[#00FFFF]/20 to-[#00FFFF]"></div>
               ))}
            </div>

            <div className="flex items-center gap-3 text-[#00FFFF] mb-4 ml-6">
              <Zap size={18} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">System_Optimization_Active</span>
            </div>

            <div className="space-y-4">
              {kernelUpgrades.map((item, i) => (
                <div key={i} className="group relative bg-[#050505] border border-[#00FFFF]/10 p-8 rounded-[2.5rem] hover:border-[#00FFFF]/40 transition-all shadow-2xl overflow-hidden">
                   {/* HUD Scan Effect */}
                   <div className="absolute inset-0 bg-[#00FFFF]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   
                   <div className="flex items-center justify-between relative z-10">
                     <div className="space-y-1">
                        <span className="text-[#00FFFF]/40 text-[9px] font-black uppercase tracking-widest block">Upgrade: {item.module}</span>
                        <h4 className="text-xl md:text-2xl font-black text-white group-hover:text-[#00FFFF] transition-colors uppercase tracking-tight italic">{item.upgrade}</h4>
                     </div>
                     <div className="text-right">
                        <span className="text-[10px] font-black text-[#00FFFF] block tracking-widest">{item.status}</span>
                        <ArrowRight size={20} className="text-[#00FFFF]/30 mt-1" />
                     </div>
                   </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Specs Footer */}
        <div className="mt-24 pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12">
           {[
             { label: 'System Uptime', value: '100% Concept Mastery' },
             { label: 'Neural Throughput', value: 'AI-Native Integration' },
             { label: 'Latency Level', value: 'Zero Rote Memory' },
             { label: 'Deployment State', value: 'Future-Proof India' }
           ].map((spec, i) => (
             <div key={i} className="space-y-2 text-center md:text-left">
                <div className="text-[9px] font-black text-slate-700 uppercase tracking-[0.4em]">{spec.label}</div>
                <div className="text-white font-black uppercase text-base md:text-lg tracking-tighter">{spec.value}</div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
