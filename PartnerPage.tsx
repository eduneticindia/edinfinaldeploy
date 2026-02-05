
import React from 'react';

const PartnerPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00FFFF]/5 blur-[160px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-[#00FFFF]/30"></div>
            <div className="text-[#00FFFF] text-xs font-black uppercase tracking-[0.5em]">System Update</div>
            <div className="w-12 h-[2px] bg-[#00FFFF]/30"></div>
          </div>
          
          <h1 className="text-7xl md:text-[12rem] font-black text-white leading-none uppercase tracking-tighter italic glow-cyan">
            COMING <br /> <span className="text-[#00FFFF]">SOON</span>
          </h1>
          
          <p className="text-slate-500 text-xl md:text-2xl font-bold max-w-2xl mt-8 italic tracking-tight">
            Our strategic partnership infrastructure is currently being optimized for the 2025 academic session.
          </p>

          <div className="mt-16 flex justify-center gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-[#00FFFF]/20 animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></div>
            ))}
          </div>
        </div>
      </div>
      
      {/* HUD Lines for style */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent"></div>
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent"></div>
      </div>
    </div>
  );
};

export default PartnerPage;
