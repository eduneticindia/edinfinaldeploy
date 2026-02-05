
import React from 'react';
import { PILLARS } from '../constants';
import { motion } from 'framer-motion';

const PillarsSection: React.FC = () => {
  return (
    <section id="partner" className="pt-24 pb-32 md:pt-40 md:pb-52 relative overflow-hidden bg-black">
      {/* Dynamic System Grid Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#00FFFF 1px, transparent 0)', backgroundSize: '60px 60px' }}></div>
      
      {/* Large Ambient Pulsing Orbs */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[#00FFFF]/5 blur-[140px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-purple-600/5 blur-[140px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-32">
          {/* Badge removed as per user request */}
          <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase leading-[0.8] mb-10">
            CORE <span className="text-[#00FFFF] glow-cyan italic">PILLARS</span>
          </h2>
          
          <p className="text-xl md:text-3xl text-slate-500 font-bold leading-tight max-w-2xl mx-auto italic">
            The neural framework of <span className="text-white">Future India</span>, built on six unshakeable drivers of excellence.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {PILLARS.map((pillar, i) => (
            <motion.div 
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative"
            >
              {/* Card Outer Glow - Triggers on Laptop Hover & Mobile Scroll */}
              <motion.div 
                className="absolute -inset-1 opacity-0 group-hover:opacity-25 blur-xl rounded-[3rem] pointer-events-none transition-opacity duration-500"
                whileInView={{ 
                  opacity: [0, 0.25, 0]
                }}
                viewport={{ once: false, amount: 0.7 }}
                transition={{ duration: 1.5 }}
                style={{ backgroundColor: pillar.color }}
              ></motion.div>

              <div className="relative bg-[#050505] border border-white/5 p-10 md:p-14 rounded-[3.5rem] transition-all duration-700 group-hover:border-white/20 flex flex-col justify-between min-h-[520px] overflow-hidden shadow-2xl">
                
                {/* Background Scanline Pattern */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity"
                     style={{ backgroundImage: 'linear-gradient(0deg, transparent 50%, #fff 50%)', backgroundSize: '100% 4px' }}></div>

                {/* Energy Core Orb */}
                <motion.div 
                  className="absolute -top-10 -right-10 w-40 h-40 blur-[60px] opacity-10 rounded-full transition-all duration-700 group-hover:opacity-40 group-hover:scale-150"
                  whileInView={{ 
                    opacity: [0.1, 0.4, 0.1],
                    scale: [1, 1.4, 1]
                  }}
                  viewport={{ once: false, amount: 0.7 }}
                  transition={{ duration: 1.5 }}
                  style={{ backgroundColor: pillar.color }}
                ></motion.div>

                {/* Header: Module Info */}
                <div className="relative z-10 flex items-start justify-between mb-12">
                   <motion.div 
                    className="w-24 h-24 rounded-[2rem] flex items-center justify-center border-2 transition-all duration-700 shadow-2xl overflow-hidden relative group-hover:rotate-[15deg] group-hover:scale-115 group-hover:border-white/40"
                    whileInView={{ 
                      rotate: [0, 15, 0],
                      scale: [1, 1.15, 1],
                    }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{ duration: 1.5 }}
                    style={{ 
                      color: pillar.color,
                      borderColor: `${pillar.color}30`,
                      backgroundColor: `${pillar.color}05`
                    }}
                  >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
                    {React.cloneElement(pillar.icon as React.ReactElement<any>, { size: 40, strokeWidth: 2.5 })}
                  </motion.div>
                  
                  <div className="text-right">
                    <div className="text-[9px] font-black text-slate-700 tracking-[0.4em] uppercase group-hover:text-[#00FFFF] transition-colors">
                      Status: Active
                    </div>
                    <div className="text-white/5 font-black text-5xl tracking-tighter group-hover:text-white/10 transition-colors">
                      0{i + 1}
                    </div>
                  </div>
                </div>

                {/* Body: Content */}
                <div className="relative z-10 space-y-6">
                  <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-[0.85] group-hover:translate-x-2 transition-transform duration-500">
                    {pillar.title.split(' ').map((word, idx) => (
                      <span key={idx} className={idx === 1 ? "block text-slate-500 group-hover:text-white" : "block"}>
                        {word} {idx === 0 && <br />}
                      </span>
                    ))}
                  </h3>
                  
                  <p className="text-slate-500 leading-relaxed text-base md:text-xl font-bold group-hover:text-slate-200 transition-colors duration-700">
                    {pillar.description}
                  </p>
                </div>

                {/* Footer: Tech Readout */}
                <div className="relative z-10 pt-10 mt-12 border-t border-white/5 flex items-center justify-between">
                   <div className="flex flex-col gap-1">
                      <div className="flex gap-1">
                        {[1,2,3,4,5,6].map(bit => (
                          <div key={bit} className="w-4 h-1 rounded-full bg-white/5 overflow-hidden">
                            <motion.div 
                              className="h-full bg-[#00FFFF] w-full origin-left" 
                              whileInView={{ scaleX: [0, 1, 0] }}
                              viewport={{ once: false, amount: 0.9 }}
                              transition={{ duration: 1, delay: bit * 0.1 }}
                            ></motion.div>
                          </div>
                        ))}
                      </div>
                      <span className="text-[8px] font-black tracking-[0.4em] text-slate-800 uppercase group-hover:text-[#00FFFF]/50 transition-colors">Architecture_Valid_v3</span>
                   </div>
                   
                   <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00FFFF]"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00FFFF]"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00FFFF]"></div>
                   </div>
                </div>

                {/* Cyber Scan Line Layer */}
                <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-[3.5rem]">
                  <motion.div 
                    className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    whileInView={{ y: ['-100%', '600px'] }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 2 }}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .glow-cyan {
          text-shadow: 0 0 30px rgba(0, 255, 255, 0.4);
        }
      `}</style>
    </section>
  );
};

export default PillarsSection;
