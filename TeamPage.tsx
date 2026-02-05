
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Instagram, ArrowUpRight, Zap, X, Terminal, Target, Briefcase, Globe, Sparkles, ShieldCheck } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

const ProfileOverlay = ({ member, onClose }: { member: any; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black/98 backdrop-blur-3xl overflow-y-auto custom-scrollbar"
    >
      <div className="min-h-screen relative p-6 md:p-12 lg:p-20">
        {/* Background Atmosphere */}
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-cyan-500/5 blur-[200px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-500/5 blur-[200px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-16 md:mb-24">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-cyan-400/10 rounded-2xl border border-cyan-400/20 text-cyan-400">
                  <ShieldCheck size={24} />
               </div>
               <div className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-[0.5em]">Class_Alpha_Access</div>
            </div>
            <button 
              onClick={onClose}
              className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all group"
            >
              <X size={28} className="group-hover:rotate-90 transition-transform duration-500" />
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            {/* Left Column: Visual Portrait */}
            <div className="space-y-10">
               <div className="relative aspect-[4/5] w-full rounded-[4rem] overflow-hidden border border-white/10 shadow-[0_50px_120px_rgba(0,0,0,0.9)] bg-zinc-900 group/profile">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top transition-transform duration-[2s] group-hover/profile:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                  
                  <div className="absolute bottom-12 left-12 flex flex-col gap-2">
                    <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">{member.specialty}</span>
                    <h3 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">{member.role}</h3>
                  </div>
               </div>

               <div className="flex gap-4">
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} target="_blank" className="flex-1 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-black transition-all gap-3 font-black uppercase tracking-widest text-xs">
                      <Linkedin size={20} /> LinkedIn
                    </a>
                  )}
                  <a href={member.socials.instagram} target="_blank" className="flex-1 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-black transition-all gap-3 font-black uppercase tracking-widest text-xs">
                    <Instagram size={20} /> Instagram
                  </a>
               </div>
            </div>

            {/* Right Column: Bio & Tech Readout */}
            <div className="space-y-12 py-4">
               <div className="space-y-2">
                  <h2 className="text-7xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none italic">
                    {member.name.split(' ')[0]} <br />
                    <span className="text-cyan-400">{member.name.split(' ')[1]}</span>
                  </h2>
               </div>

               <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-cyan-400">
                      <Terminal size={18} />
                      <span className="text-xs font-black uppercase tracking-[0.3em]">Operational_Dossier</span>
                    </div>
                    <p className="text-slate-400 text-xl md:text-2xl font-bold leading-relaxed">
                      {member.journey || member.bio}
                    </p>
                  </div>

                  {/* Skill Progress Bar - Liquid Pulse */}
                  <div className="grid grid-cols-1 gap-6 py-10 border-y border-white/5">
                    {member.stats.map((stat: any, i: number) => (
                      <div key={i} className="space-y-3">
                         <div className="flex justify-between items-end">
                            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{stat.label}</span>
                            <span className="text-2xl font-black text-white">{stat.value}%</span>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${stat.value}%` }}
                              transition={{ duration: 1.5, delay: 0.5 + (i * 0.1) }}
                              className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                            />
                         </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-white font-black uppercase text-xl tracking-tight flex items-center gap-3">
                      <Zap size={20} className="text-cyan-400" /> Core_Capabilities
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {(member.expertise || []).map((exp: string, i: number) => (
                        <span key={i} className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-widest hover:border-cyan-400 hover:text-cyan-400 transition-colors">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
               </div>

               {/* Professional Connection CTA */}
               <a 
                 href={`mailto:eduneticindia@zohomail.in?subject=Direct Inquiry for ${member.name}`}
                 className="block p-12 rounded-[3.5rem] bg-cyan-400 text-black group relative overflow-hidden transition-transform hover:scale-[1.01]"
               >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="space-y-1">
                      <h4 className="text-3xl font-black uppercase tracking-tight">Establish Connection</h4>
                      <p className="font-bold opacity-60">Open professional communication link for {member.name}</p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-black text-cyan-400 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                      <ArrowUpRight size={32} strokeWidth={3} />
                    </div>
                  </div>
                  {/* Decorative Mesh */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
               </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const TeamCard = ({ member, index, onOpen }: { member: any; index: number; onOpen: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative group w-full h-full"
    >
      {/* Symmetric High-Density Card */}
      <div className="relative bg-[#050505] border border-white/5 rounded-[4rem] p-8 md:p-12 flex flex-col items-center text-center transition-all duration-700 group-hover:border-cyan-400/20 group-hover:bg-[#080808] group-hover:shadow-[0_40px_100px_rgba(0,0,0,0.7)] overflow-hidden h-full">
        
        {/* Enlarged Portrait Frame */}
        <div className="relative mb-12 w-full aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/5 group-hover:border-cyan-400/30 transition-all duration-700 bg-zinc-900 shadow-2xl">
           <img 
             src={member.image} 
             alt={member.name} 
             className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
           />
           {/* Color Correction Overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        {/* Content Section */}
        <div className="space-y-6 flex-grow flex flex-col items-center">
          <div className="space-y-2">
             <div className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.5em] opacity-60 group-hover:opacity-100 transition-opacity">
                {member.specialty}
             </div>
             <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-cyan-400 transition-colors">
                {member.name.split(' ')[0]} <br />
                <span className="text-slate-500 group-hover:text-white transition-colors">{member.name.split(' ')[1]}</span>
             </h3>
          </div>
          <p className="text-slate-500 text-lg font-bold leading-tight line-clamp-2 px-4 group-hover:text-slate-300 transition-colors">
            {member.bio}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-12 w-full pt-10 border-t border-white/5">
          <button 
            onClick={onOpen}
            className="w-full py-6 rounded-3xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[11px] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 group/btn shadow-xl"
          >
            Access Profile <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const TeamPage: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<any | null>(null);

  return (
    <div className="pt-40 pb-52 min-h-screen bg-black relative overflow-hidden selection:bg-cyan-400/30">
      {/* Static Atmospheric Depth */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-cyan-500/5 blur-[220px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-500/5 blur-[220px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Symmetric Editorial Header */}
        <div className="flex flex-col mb-32">
          <h1 className="text-7xl md:text-[11vw] lg:text-[14rem] font-black text-white leading-[0.75] uppercase tracking-tighter mb-12 overflow-visible">
            BEYOND <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-400 to-white italic">LIMITS.</span>
          </h1>
        </div>

        {/* High-Fidelity Symmetric Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
          {TEAM_MEMBERS.map((member, i) => (
            <TeamCard 
              key={i} 
              member={member} 
              index={i} 
              onOpen={() => setSelectedMember(member)} 
            />
          ))}
        </div>

        {/* Collective Manifesto */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-64 relative group cursor-default"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 via-white/5 to-purple-400/20 blur-[150px] rounded-full opacity-40 group-hover:opacity-80 transition-opacity duration-1000"></div>
          
          <div className="relative bg-[#050505] border border-white/5 rounded-[5rem] p-12 md:p-32 text-center overflow-hidden">
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00FFFF 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
             
             <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                <Globe size={64} className="text-cyan-400 mx-auto animate-spin-slow" strokeWidth={1} />
                <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none italic group-hover:scale-105 transition-transform duration-1000">
                  "WE ARE NOT BUILDING A PRODUCT. <br />
                  <span className="text-cyan-400 glow-cyan">WE ARE BUILDING THE FUTURE."</span>
                </h2>
                
                <div className="flex justify-center gap-3">
                   {[1,2,3,4,5,6].map(i => (
                     <div key={i} className="w-10 h-1 rounded-full bg-white/5 overflow-hidden">
                       <motion.div 
                         animate={{ x: ['-100%', '100%'] }}
                         transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                         className="w-full h-full bg-cyan-400"
                       />
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedMember && (
          <ProfileOverlay 
            member={selectedMember} 
            onClose={() => setSelectedMember(null)} 
          />
        )}
      </AnimatePresence>

      <style>{`
        .glow-cyan {
          text-shadow: 0 0 40px rgba(0, 255, 255, 0.5);
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default TeamPage;
