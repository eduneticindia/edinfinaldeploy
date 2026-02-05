
import React from 'react';
import { Check, Target, FastForward, Award } from 'lucide-react';
import { PROGRAMS } from '../constants';

const ProgramsSection: React.FC = () => {
  const icons = [<Target />, <FastForward />, <Award />];

  return (
    <section id="model" className="py-32 md:py-52 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <div className="inline-block px-4 py-1 border border-[#00FFFF]/30 rounded-full text-[#00FFFF] text-[10px] font-black uppercase tracking-[0.3em] mb-6">Learning Life-cycle</div>
          <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-[0.9]">
            The <span className="text-[#00FFFF]">Roadmap.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          {PROGRAMS.map((stage, i) => (
            <div 
              key={stage.title} 
              className="relative bg-[#080808] p-10 md:p-12 rounded-[3rem] border border-white/5 group hover:border-[#00FFFF]/30 transition-all flex flex-col justify-between min-h-[500px]"
            >
              {/* Index Number */}
              <div className="absolute top-10 right-10 text-4xl font-black text-white/5 group-hover:text-[#00FFFF]/10 transition-colors">0{i+1}</div>

              <div className="space-y-8">
                <div className="w-14 h-14 bg-[#00FFFF]/10 text-[#00FFFF] rounded-2xl flex items-center justify-center border border-[#00FFFF]/20">
                  {icons[i]}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-2 leading-tight">{stage.title}</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse"></div>
                    <span className="text-[#00FFFF] font-black text-xs uppercase tracking-widest">{stage.focus}</span>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  {stage.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-4 text-slate-400 group-hover:text-slate-200 transition-colors">
                      <Check size={14} className="text-[#00FFFF] mt-1 shrink-0" />
                      <span className="text-sm md:text-base font-bold leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <button className="w-full mt-10 py-5 rounded-2xl bg-white/5 text-white font-black uppercase tracking-widest text-[10px] hover:bg-[#00FFFF] hover:text-black transition-all border border-white/5">
                Full Specs Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
