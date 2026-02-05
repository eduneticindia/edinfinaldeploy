
import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles, ShieldCheck, Tag, Clock } from 'lucide-react';

const CampusControlBanner: React.FC = () => {
  return (
    <div className="w-full px-6 md:px-10 py-12 md:py-24">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-7xl mx-auto relative group"
      >
        {/* Glow effect matching the screenshot border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00FFFF]/40 via-transparent to-transparent rounded-[2.5rem] blur opacity-75"></div>
        
        <div className="relative bg-[#050505] border border-white/5 rounded-[2.5rem] p-8 md:p-14 overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* Background Decorative HUD (Shield) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none">
            <ShieldCheck size={400} className="text-[#00FFFF]" />
          </div>

          {/* Left Side: Branding and Badge */}
          <div className="flex flex-col items-center lg:items-start shrink-0 z-10 border-r-0 lg:border-r border-white/10 lg:pr-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-[#00FFFF] text-[10px] font-black uppercase tracking-[0.3em] mb-6">
              <Sparkles size={14} className="animate-pulse text-[#00FFFF]" /> NEXT-GEN SYSTEM
            </div>
            <h3 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none text-center lg:text-left">
              CAMPUS <br /> <span className="text-[#00FFFF] glow-cyan">CONTROL</span>
            </h3>
          </div>

          {/* Middle: Details */}
          <div className="flex-1 space-y-6 z-10 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-2">
              <div className="flex items-center gap-2 text-[#00FFFF] font-black text-2xl bg-cyan-950/10 px-4 py-2 rounded-xl">
                <Tag size={20} /> ₹499
              </div>
            </div>
            <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
              The ultimate framework to solve daily school problems and automate student tasks. 
              Master efficiency and focus on building your legacy.
            </p>
          </div>

          {/* Right side: Stylish Coming Soon Indicator */}
          <div className="shrink-0 w-full lg:w-auto z-10 flex flex-col items-center">
            <div className="relative flex flex-col items-center group/coming">
              <div className="text-white/20 absolute -inset-4 blur-xl group-hover/coming:text-[#00FFFF]/20 transition-colors"></div>
              
              <div className="relative flex items-center gap-4 px-10 py-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md">
                 <Clock size={24} className="text-[#00FFFF] animate-pulse" />
                 <span className="text-3xl md:text-4xl font-black text-[#00FFFF] uppercase italic tracking-tighter glow-cyan leading-none">
                   COMING <br className="md:hidden" /> SOON
                 </span>
              </div>
              
              <div className="mt-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00FFFF] animate-ping"></div>
                <p className="text-slate-700 text-[10px] font-black tracking-[0.4em] uppercase">Registration Locked</p>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default CampusControlBanner;
