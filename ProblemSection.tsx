
import React from 'react';
import { XCircle, AlertTriangle, TrendingDown, ShieldAlert, Cpu, Activity, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const ProblemSection: React.FC = () => {
  const problems = [
    { 
      t: "Rote Learning", 
      d: "Memorizing facts vs mastering concepts.",
      icon: <Activity size={18} />,
      status: "CRITICAL",
      color: "#F43F5E" // rose-500
    },
    { 
      t: "The Skill Gap", 
      d: "Zero exposure to Finance & AI.",
      icon: <Cpu size={18} />,
      status: "FAILURE",
      color: "#F43F5E"
    },
    { 
      t: "Rural Divide", 
      d: "Quality gated behind urban walls.",
      icon: <AlertTriangle size={18} />,
      status: "OFFLINE",
      color: "#F43F5E"
    },
    { 
      t: "Mental Stress", 
      d: "Ranks over child well-being.",
      icon: <ShieldAlert size={18} />,
      status: "WARNING",
      color: "#F43F5E"
    }
  ];

  const stats = [
    { label: 'Skill Gap', value: '47%', sub: 'Graduates unemployable', color: '#00FFFF' },
    { label: 'Rural Reach', value: '65%', sub: 'Lack tech access', color: '#F59E0B' },
    { label: 'Fin-Lit', value: '24%', sub: 'Adults literate', color: '#EC4899' },
    { label: 'Priority', value: '#1', sub: 'Reform is urgent', color: '#00FFFF' },
  ];

  return (
    <section id="about" className="pt-20 pb-16 md:pt-52 md:pb-32 bg-black relative overflow-hidden">
      {/* Background HUD Graphics */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
        <div className="absolute top-1/4 left-10 w-64 h-64 border border-rose-500 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-32 items-start">
          
          {/* Left Column: Messaging & Problem Cards */}
          <div className="space-y-10 md:space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4 md:space-y-6"
            >
              <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.85] uppercase tracking-tighter">
                THE <span className="text-rose-500 italic">BROKEN</span> <br /> 
                <span className="text-slate-700">SYSTEM.</span>
              </h2>
              
              <p className="text-lg md:text-2xl text-slate-400 leading-relaxed max-w-xl font-bold italic">
                Degrees are rising, but skills are <span className="text-white">plummeting.</span> The 100-year-old classroom model is failing the AI-generation.
              </p>
            </motion.div>
            
            {/* Problems Grid: Updated to 2 columns on mobile */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4">
              {problems.map((point, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6 p-4 md:p-6 rounded-[2rem] bg-[#050505] border border-white/5 hover:border-rose-500/30 transition-all duration-500 cursor-crosshair overflow-hidden shadow-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-500/[0.02] to-transparent pointer-events-none"></div>
                  
                  {/* Corner Brackets */}
                  <div className="absolute top-3 left-3 w-4 h-4 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
                    <div className="absolute top-0 left-0 w-[1px] h-2 bg-white group-hover:bg-rose-500"></div>
                    <div className="absolute top-0 left-0 w-2 h-[1px] bg-white group-hover:bg-rose-500"></div>
                  </div>

                  {/* Status Indicator */}
                  <div className="absolute top-3 right-4 text-[6px] md:text-[8px] font-black text-rose-500/40 uppercase tracking-widest group-hover:text-rose-500 transition-colors">
                    {point.status}
                  </div>

                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-rose-500/10 flex items-center justify-center shrink-0 border border-rose-500/20 group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-black transition-all">
                    {point.icon}
                  </div>
                  
                  <div className="space-y-1 relative z-10">
                    <span className="text-white font-black block text-sm md:text-xl tracking-tight uppercase group-hover:text-rose-500 transition-colors">
                      {point.t}
                    </span>
                    <span className="text-slate-500 text-[10px] md:text-sm font-bold leading-tight block max-w-sm group-hover:text-slate-300 transition-colors">
                      {point.d}
                    </span>
                  </div>

                  {/* Scanning Laser */}
                  <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-[2rem]">
                    <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-rose-500/30 to-transparent -translate-y-full group-hover:animate-sweep"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Stats Wall - 2 columns on mobile */}
          <div className="lg:sticky lg:top-40 grid grid-cols-2 gap-3 md:gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-[#050505] p-5 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-white/5 hover:border-[#00FFFF]/30 transition-all duration-700 flex flex-col justify-end overflow-hidden shadow-2xl min-h-[160px] md:min-h-[280px]"
              >
                {/* HUD Scan Line */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-white/20 -translate-y-full group-hover:animate-sweep pointer-events-none"></div>
                
                {/* Corner Brackets */}
                <div className="absolute top-4 left-4 w-4 h-4 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 left-0 w-[1px] h-2 bg-white group-hover:bg-[#00FFFF]"></div>
                  <div className="absolute top-0 left-0 w-2 h-[1px] bg-white group-hover:bg-[#00FFFF]"></div>
                </div>

                {/* Background Number Decal */}
                <div className="absolute top-4 right-6 text-5xl md:text-8xl font-black text-white/5 group-hover:text-[#00FFFF]/5 transition-colors pointer-events-none">
                  0{i + 1}
                </div>

                <div className="relative z-10 space-y-1 md:space-y-2">
                  <div className="text-[#00FFFF] font-black text-[6px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] opacity-60 group-hover:opacity-100 transition-opacity">
                    Data_Readout
                  </div>
                  <div 
                    className="text-4xl xs:text-5xl md:text-8xl font-black text-white tracking-tighter group-hover:scale-[1.03] transition-transform origin-left leading-none group-hover:glow-text"
                    style={{ color: 'white' }}
                  >
                    {stat.value}
                  </div>
                  <div className="space-y-0.5 md:space-y-1">
                    <div className="text-white font-black uppercase text-[10px] md:text-lg tracking-tight">
                      {stat.label}
                    </div>
                    <div className="text-slate-500 text-[8px] md:text-sm font-bold uppercase tracking-wide leading-tight group-hover:text-slate-300">
                      {stat.sub}
                    </div>
                  </div>
                </div>

                {/* Dynamic Accent Background */}
                <div 
                  className="absolute -bottom-10 -right-10 w-24 h-24 blur-[40px] opacity-0 group-hover:opacity-20 transition-opacity rounded-full pointer-events-none"
                  style={{ backgroundColor: stat.color }}
                ></div>
              </motion.div>
            ))}
            
            {/* Action Call: Adjusted for mobile grid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="col-span-2 p-6 md:p-10 bg-[#00FFFF]/5 rounded-[2.5rem] md:rounded-[3rem] border border-[#00FFFF]/20 flex flex-row items-center justify-between gap-4 group/cta cursor-pointer hover:bg-[#00FFFF]/10 transition-all"
            >
               <div className="space-y-1 md:space-y-2 text-left">
                 <div className="text-[#00FFFF] text-[7px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em]">Infrastructure Audit</div>
                 <h4 className="text-lg md:text-2xl font-black text-white uppercase tracking-tight">System requires critical patch.</h4>
               </div>
               <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-[#00FFFF] flex items-center justify-center text-black group-hover/cta:scale-110 transition-transform shadow-[0_0_30px_rgba(0,255,255,0.2)] shrink-0">
                 {/* Fix: Removed non-existent 'md:size' prop from TrendingDown component */}
                 <TrendingDown size={24} strokeWidth={3} className="rotate-180" />
               </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes sweep {
          0% { transform: translateY(-100%); opacity: 0; }
          40% { opacity: 0.8; }
          100% { transform: translateY(400px); opacity: 0; }
        }
        .group:hover .group-hover\\:animate-sweep {
          animation: sweep 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .glow-text {
          text-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </section>
  );
};

export default ProblemSection;
