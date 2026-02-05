
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Users, School, GraduationCap, Laptop, Activity, Zap, ArrowUpRight } from 'lucide-react';

const CountUp = ({ to, duration = 2.5 }: { to: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration: duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (value) => {
          setCount(Math.floor(value));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, to, duration]);

  return <span ref={ref}>{count}</span>;
};

const DataBoardSection: React.FC = () => {
  const stats = [
    { label: 'STUDENTS_IMPACTED', value: 10, suffix: '+', icon: <Users className="w-4 h-4 md:w-5 md:h-5" />, color: '#00FFFF' },
    { label: 'TEACHERS_TRAINED', value: 2, suffix: '+', icon: <GraduationCap className="w-4 h-4 md:w-5 md:h-5" />, color: '#A855F7' },
    { label: 'SCHOOLS_PARTNERED', value: 0, suffix: '+', icon: <School className="w-4 h-4 md:w-5 md:h-5" />, color: '#EC4899' },
    { label: 'COURSES_LAUNCHED', value: 0, suffix: '+', icon: <Laptop className="w-4 h-4 md:w-5 md:h-5" />, color: '#10B981' },
  ];

  return (
    <section className="px-4 md:px-10 py-16 md:py-32 bg-black relative">
      {/* Background Section Decor */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Changed to grid-cols-2 for mobile to show two flashcards side-by-side */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ 
                opacity: 1, 
                y: 0,
                borderColor: ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)'],
              }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className="group relative bg-[#050505] border border-white/5 p-4 md:p-10 rounded-[2rem] md:rounded-[3rem] flex flex-col items-start transition-all duration-700 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
            >
              {/* Internal Glass Depth */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none"></div>
              
              {/* Corner Brackets - Scaled for Mobile */}
              <div className="absolute top-3 left-3 md:top-6 md:left-6 w-4 h-4 md:w-8 md:h-8 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-0 left-0 w-[1px] md:w-[2px] h-2 md:h-3 bg-white group-hover:bg-[#00FFFF]"></div>
                <div className="absolute top-0 left-0 w-2 md:w-3 h-[1px] md:h-[2px] bg-white group-hover:bg-[#00FFFF]"></div>
              </div>

              {/* Top Meta-Data Row */}
              <div className="flex items-center justify-between w-full mb-6 md:mb-10 relative z-10">
                <div 
                  className="w-8 h-8 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-[10deg] shadow-lg"
                  style={{ backgroundColor: `${stat.color}15`, color: stat.color, border: `1px solid ${stat.color}30` }}
                >
                  {stat.icon}
                </div>
                <div className="flex flex-col items-end hidden xs:flex">
                  <div className="flex items-center gap-1 mb-0.5 md:mb-1">
                    <span className="text-[6px] md:text-[7px] font-black text-slate-600 uppercase tracking-[0.3em]">Live</span>
                    <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Main Data Visual - Adjusted Font Sizes for 2-column mobile */}
              <div className="space-y-1 md:space-y-2 relative z-10 w-full mb-6 md:mb-10">
                <div className="flex items-baseline gap-0.5 md:gap-1 overflow-visible">
                  <span className="text-4xl xs:text-5xl md:text-8xl font-black text-white tracking-tighter leading-none group-hover:text-white transition-colors duration-500 group-hover:glow-text">
                    <CountUp to={stat.value} />
                  </span>
                  <span 
                    className="text-lg xs:text-xl md:text-3xl font-black transition-colors duration-500"
                    style={{ color: stat.color }}
                  >
                    {stat.suffix}
                  </span>
                </div>
                
                <h4 className="text-[7px] xs:text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] md:tracking-[0.5em] group-hover:text-slate-300 transition-colors pt-1">
                  {stat.label.split('_')[0]}
                </h4>
              </div>

              {/* Micro-Metrics Bar */}
              <div className="w-full space-y-2 relative z-10 pt-4 md:pt-6 border-t border-white/5">
                <div className="flex justify-between items-center text-[6px] md:text-[8px] font-bold text-slate-700 uppercase tracking-widest">
                  <span className="hidden xs:inline">Throughput</span>
                  <span className="text-[#00FFFF]">{stat.value > 0 ? (stat.value / 1.5).toFixed(1) : "0.0"}%</span>
                </div>
                <div className="h-[2px] md:h-1 w-full bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.value > 0 ? '70%' : '5%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-transparent"
                    style={{ backgroundColor: stat.color }}
                   />
                </div>
              </div>

              {/* Bottom Interactive Trigger - Hide on mobile to save space, or keep small */}
              <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-500 hidden md:flex">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00FFFF]">
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Dynamic Accent Background */}
              <div 
                className="absolute -bottom-16 -right-16 w-32 md:w-48 h-32 md:h-48 blur-[60px] md:blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity rounded-full pointer-events-none"
                style={{ backgroundColor: stat.color }}
              ></div>

              {/* High-Contrast Scanning Laser */}
              <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-[2rem] md:rounded-[3rem]">
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#00FFFF]/30 to-transparent -translate-y-full group-hover:animate-sweep"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* System Connectivity Readout - Re-centered for mobile */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 flex flex-col md:flex-row items-center justify-between px-2 md:px-6 gap-4 md:gap-6"
        >
           <div className="flex items-center gap-4 md:gap-6">
              <div className="flex items-center gap-2">
                <Activity size={10} className="text-[#00FFFF]" />
                <span className="text-[7px] md:text-[9px] font-mono text-slate-500 uppercase tracking-[0.3em] md:tracking-[0.4em]">Optimal</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={10} className="text-amber-500" />
                <span className="text-[7px] md:text-[9px] font-mono text-slate-500 uppercase tracking-[0.3em] md:tracking-[0.4em]">Active</span>
              </div>
           </div>
           
           <div className="flex items-center gap-2 md:gap-3">
              <span className="text-[7px] md:text-[8px] font-mono text-slate-700 uppercase tracking-widest hidden xs:inline">Aggregating_Streams</span>
              <div className="flex gap-1">
                {[1,2,3,4,5,6].map(i => (
                  <motion.div 
                    key={i} 
                    animate={{ scaleY: [1, 2.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                    className="w-[1px] md:w-0.5 h-2 md:h-3 bg-[#00FFFF]/40 rounded-full"
                  />
                ))}
              </div>
           </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes sweep {
          0% { transform: translateY(-100%); opacity: 0; }
          40% { opacity: 0.8; }
          100% { transform: translateY(500px); opacity: 0; }
        }
        .group:hover .group-hover\\:animate-sweep {
          animation: sweep 3.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .glow-text {
          text-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
        }
        @media (max-width: 380px) {
          .xs\\:text-5xl { font-size: 2.5rem; }
          .xs\\:text-xl { font-size: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default DataBoardSection;
