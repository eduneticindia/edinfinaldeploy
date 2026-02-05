
import React, { useState } from 'react';
import { Search, Sparkles, Lock, ArrowRight, Gift, Zap, Clock } from 'lucide-react';

const CoursesPage: React.FC = () => {
  return (
    <div className="pt-40 pb-32 min-h-screen selection:bg-[#00FFFF]/30">
      {/* Hero Header */}
      <section className="px-6 md:px-10 mb-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-500 text-xs font-black border border-amber-500/20 uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Coming Soon: Edunetic Academy
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.85] uppercase tracking-tighter">
            THE SKILL <br />
            <span className="text-[#00FFFF] italic">REVOLUTION</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
            We are building India's most advanced skill ecosystem for school students. Join the waitlist to get early access.
          </p>
        </div>
        
        {/* Massive Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[800px] bg-[#00FFFF]/5 blur-[160px] rounded-full"></div>
      </section>

      {/* Special Offer Banner / Waitlist Form */}
      <section className="px-6 md:px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="relative group overflow-hidden bg-gradient-to-r from-blue-900/40 to-[#00FFFF]/10 p-8 md:p-12 rounded-[3rem] border border-[#00FFFF]/30 shadow-2xl shadow-[#00FFFF]/5">
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
              <Gift size={120} className="text-[#00FFFF]" />
            </div>
            
            <div className="relative z-10 flex flex-col xl:flex-row items-center justify-between gap-10">
              <div className="space-y-4 text-center xl:text-left">
                <div className="flex items-center justify-center xl:justify-start gap-2 text-[#00FFFF] font-black uppercase tracking-widest text-sm">
                  <Zap size={16} fill="currentColor" /> Limited Early Bird Offer
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase tracking-tighter">
                  First 50 Users Get <br />
                  A <span className="text-[#00FFFF]">Paid Course FREE</span>
                </h2>
                <p className="text-slate-400 text-lg md:text-xl font-medium">
                  Be among the first 50 to join our waitlist and unlock one premium skill module at zero cost.
                </p>
              </div>

              <div className="shrink-0 w-full xl:w-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="px-6 py-5 rounded-2xl bg-black/80 border border-white/10 text-white focus:border-[#00FFFF] outline-none w-full font-bold placeholder:text-slate-700"
                  />
                  <input 
                    type="tel" 
                    placeholder="Mobile Number"
                    className="px-6 py-5 rounded-2xl bg-black/80 border border-white/10 text-white focus:border-[#00FFFF] outline-none w-full font-bold placeholder:text-slate-700"
                  />
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="px-6 py-5 rounded-2xl bg-black/80 border border-white/10 text-white focus:border-[#00FFFF] outline-none w-full sm:col-span-2 md:col-span-1 xl:col-span-2 font-bold placeholder:text-slate-700"
                  />
                  <button className="px-10 py-5 rounded-2xl bg-[#00FFFF] text-black font-black uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-xl shadow-[#00FFFF]/20 whitespace-nowrap sm:col-span-2 md:col-span-3 xl:col-span-2">
                    RESERVE SPOT
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .glow-cyan {
          text-shadow: 0 0 30px rgba(0, 255, 255, 0.4), 0 0 60px rgba(0, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default CoursesPage;
