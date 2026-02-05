
import React from 'react';
import { Globe, Zap, Clock } from 'lucide-react';

interface UpgradeSchoolSectionProps {
  onPartnerClick: () => void;
}

const UpgradeSchoolSection: React.FC<UpgradeSchoolSectionProps> = ({ onPartnerClick }) => {
  return (
    <section id="partner-trigger" className="px-6 md:px-10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden bg-[#050505] rounded-[3rem] md:rounded-[4rem] border border-[#00FFFF]/20 p-8 md:p-20 flex flex-col lg:flex-row items-stretch justify-between gap-12 group shadow-[0_0_60px_rgba(0,255,255,0.05)]">
          
          {/* Dynamic Background Effects */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00FFFF]/05 blur-[150px] rounded-full group-hover:bg-[#00FFFF]/10 transition-all duration-1000 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/05 blur-[120px] rounded-full pointer-events-none"></div>
          
          {/* Background Grid Pattern within card */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00FFFF 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>

          <div className="relative z-10 flex-1 flex flex-col justify-center space-y-8">
            <div className="flex flex-wrap items-center gap-4">
               <div className="px-4 py-1.5 bg-[#00FFFF]/10 text-[#00FFFF] text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-[#00FFFF]/30 flex items-center gap-2">
                 <Zap size={14} fill="currentColor" /> SCHOOL TRANSFORMATION
               </div>
               <div className="px-4 py-1.5 bg-white/5 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-white/10 flex items-center gap-2">
                 <Globe size={14} /> PAN-INDIA DEPLOYMENT
               </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.85]">
                UPGRADE <br /> <span className="text-[#00FFFF] glow-cyan italic">YOUR SCHOOL.</span>
              </h2>
              <p className="text-slate-400 text-xl md:text-2xl font-semibold max-w-2xl leading-snug">
                The classroom hasn't changed in 100 years. We change it today. Become an <span className="text-white italic">Edunetic Partner School.</span>
              </p>
            </div>
          </div>

          {/* Right Side: Replaced with Coming Soon stylish UI */}
          <div className="relative z-10 shrink-0 w-full lg:w-[400px] flex flex-col items-center justify-center p-8 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-[#00FFFF]/10 shadow-2xl group/card overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
            
            <div className="w-24 h-24 rounded-full bg-[#00FFFF]/5 border border-[#00FFFF]/20 flex items-center justify-center mb-8 relative">
               <Clock size={44} className="text-[#00FFFF] animate-pulse" />
               <div className="absolute inset-0 rounded-full border border-[#00FFFF]/20 scale-125 animate-ping opacity-20"></div>
            </div>

            <div className="text-center space-y-2 relative z-10">
              <h3 className="text-[#00FFFF] text-5xl font-black uppercase tracking-tighter italic glow-cyan leading-none">
                COMING <br /> SOON
              </h3>
              <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px] pt-4">Registration Locked</p>
            </div>

            <div className="mt-10 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            
            <p className="mt-8 text-white/40 text-center font-bold text-sm italic leading-tight px-6">
              "Building the neural architecture for India's smartest campuses."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpgradeSchoolSection;
