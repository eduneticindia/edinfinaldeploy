
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Target, Cpu, Zap, Globe, Rocket, ArrowDown, ChevronRight, X, Sparkles, Activity, ArrowLeft } from 'lucide-react';

interface ModuleDetail {
  title: string;
  text: string;
  color: string;
  icon: React.ReactNode;
  tag: string;
  details: string[];
  metrics: { label: string; value: string }[];
}

const AboutPage: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleDetail | null>(null);

  const cards: ModuleDetail[] = [
    {
      title: "Our Mission",
      text: "Helping schools create future-ready, AI-ready students who are not just academically strong, but confident and skilled.",
      color: "#00FFFF",
      icon: <Target size={28} />,
      tag: "CORE_PURPOSE",
      details: [
        "Replacing rote learning with cognitive development.",
        "Developing confidence through public speaking modules.",
        "Engineering a growth mindset in primary years.",
        "Aligning academic goals with global industry standards."
      ],
      metrics: [
        { label: "Confidence_Index", value: "+85%" },
        { label: "Skill_Retention", value: "92%" }
      ]
    },
    {
      title: "What We Do",
      text: "We partner with schools to enhance their curriculum by integrating real-life skills and experiential learning.",
      color: "#A855F7",
      icon: <Zap size={28} />,
      tag: "STRATEGY",
      details: [
        "Curriculum auditing for CBSE schools.",
        "Teacher training workshops for activity-based methods.",
        "Deployment of digital learning infrastructure.",
        "Continuous performance monitoring via AI dashboards."
      ],
      metrics: [
        { label: "Implementation_Speed", value: "Sub_14d" },
        { label: "User_Satisfaction", value: "4.9/5" }
      ]
    },
    {
      title: "Beyond Textbooks",
      text: "Students experience the real world through hands-on projects and practical learning frameworks.",
      color: "#EC4899",
      icon: <Globe size={28} />,
      tag: "METHODOLOGY",
      details: [
        "Kinetic learning modules for complex science topics.",
        "Gamified mathematics frameworks.",
        "History through interactive storytelling and VR simulation.",
        "Real-world lab experiments conducted in regular classrooms."
      ],
      metrics: [
        { label: "Engagement_Rate", value: "3.5x" },
        { label: "Concept_Clarity", value: "98%" }
      ]
    },
    {
      title: "Innovation & AI",
      text: "Introducing students to startups and entrepreneurship. Selected students receive certifications.",
      color: "#10B981",
      icon: <Cpu size={28} />,
      tag: "TECH_STACK",
      details: [
        "Direct access to low-code/no-code AI builders.",
        "Prompt engineering for young creators.",
        "Startup simulation bootcamps.",
        "Certification recognized by Edunetic partner networks."
      ],
      metrics: [
        { label: "AI_Literacy", value: "Top_1%" },
        { label: "Projects_Built", value: "500+" }
      ]
    },
    {
      title: "Industry Mentorship",
      text: "We bring entrepreneurs and industry professionals into the school ecosystem to guide students.",
      color: "#F59E0B",
      icon: <Rocket size={28} />,
      tag: "NETWORK",
      details: [
        "Live Q&A sessions with startup founders.",
        "Virtual internships for Grade 9-12 students.",
        "Professional portfolio building workshops.",
        "Networking opportunities with angel investors."
      ],
      metrics: [
        { label: "Mentor_Network", value: "200+" },
        { label: "Intern_Placements", value: "50+" }
      ]
    },
    {
      title: "Affordable Excellence",
      text: "High-impact, future-focused education designed to be inclusive and accessible for all schools.",
      color: "#3B82F6",
      icon: <Shield size={28} />,
      tag: "ACCESSIBILITY",
      details: [
        "Modular pricing structures for rural schools.",
        "Low-bandwidth optimized digital resources.",
        "Community learning centers in Tier 3 cities.",
        "Grant-aided programs for low-income areas."
      ],
      metrics: [
        { label: "Rural_Impact", value: "65%" },
        { label: "Inclusivity_Score", value: "Perfect" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
    }
  };

  return (
    <div className="pt-32 pb-20 overflow-hidden bg-black selection:bg-[#00FFFF]/30 min-h-screen">
      <AnimatePresence>
        {activeModule && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-black overflow-y-auto custom-scrollbar"
          >
            {/* Mission Detail View */}
            <div className="min-h-screen flex flex-col p-6 md:p-12 lg:p-20 relative">
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none blur-[120px]"
                style={{ background: `radial-gradient(circle at 50% 50%, ${activeModule.color}, transparent)` }}
              ></div>
              
              <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col h-full">
                <button 
                  onClick={() => setActiveModule(null)}
                  className="group self-start flex items-center gap-4 text-slate-500 hover:text-white transition-all mb-12 md:mb-20"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#00FFFF]/50 transition-colors">
                    <ArrowLeft size={20} className="group-hover:text-[#00FFFF] transition-colors" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.5em]">Abort_Mission_Readout</span>
                </button>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                  <div className="space-y-8 md:space-y-12 overflow-visible">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                         <div 
                           className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center border transition-all duration-500"
                           style={{ color: activeModule.color, borderColor: `${activeModule.color}40`, backgroundColor: `${activeModule.color}10` }}
                         >
                           {activeModule.icon}
                         </div>
                         <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">{activeModule.tag}</div>
                      </div>
                      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-[0.85] overflow-visible">
                        {activeModule.title.split(' ').map((word, i) => (
                          <span key={i} className="block whitespace-nowrap" style={{ color: i === 1 ? activeModule.color : undefined }}>
                            {word}
                          </span>
                        ))}
                      </h2>
                    </div>

                    <p className="text-lg md:text-2xl lg:text-3xl text-slate-400 font-bold leading-tight max-w-xl">
                      {activeModule.text}
                    </p>

                    <div className="grid grid-cols-2 gap-8 py-10 border-y border-white/10">
                      {activeModule.metrics.map((m, i) => (
                        <div key={i} className="space-y-2">
                          <div className="text-3xl md:text-5xl font-black text-white tracking-tighter" style={{ color: activeModule.color }}>{m.value}</div>
                          <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-10 bg-white/5 p-8 md:p-14 rounded-[2.5rem] border border-white/10 relative overflow-hidden group h-fit">
                     <div className="absolute top-0 right-0 p-8 opacity-10">
                       <Activity size={100} style={{ color: activeModule.color }} className="animate-pulse" />
                     </div>
                     <h4 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                       <Sparkles size={20} style={{ color: activeModule.color }} /> Deep_Dive_Specs
                     </h4>
                     <ul className="space-y-5">
                       {activeModule.details.map((detail, i) => (
                         <motion.li 
                           key={i} 
                           initial={{ opacity: 0, x: 20 }}
                           animate={{ opacity: 1, x: 0 }}
                           transition={{ delay: 0.3 + (i * 0.1) }}
                           className="flex gap-4 items-start group/li"
                         >
                            <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 transition-transform group-hover/li:scale-150" style={{ backgroundColor: activeModule.color }}></div>
                            <span className="text-slate-400 text-base md:text-lg font-medium group-hover/li:text-white transition-colors">
                              {detail}
                            </span>
                         </motion.li>
                       ))}
                     </ul>

                     <div className="mt-16 flex flex-col gap-4">
                        <div className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Neural_Integration_Status</div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2 }}
                            className="h-full" 
                            style={{ backgroundColor: activeModule.color }}
                          />
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Cinematic Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(0,255,255,0.02)_0%,_transparent_50%)]"></div>
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-[#00FFFF]/5 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Header Section */}
      <section className="px-6 md:px-10 mb-32 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="h-10"></div> 

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-[10vw] lg:text-[12rem] font-black text-white leading-[0.8] uppercase tracking-tighter mb-12"
          >
            THE <span className="text-[#00FFFF] italic glow-cyan">EDUNETIC</span> <br /> 
            <span className="text-white">METHOD.</span>
          </motion.h1>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-xl md:text-3xl text-slate-400 font-bold max-w-4xl leading-tight"
            >
              Beyond traditional boundaries. We are re-engineering the <span className="text-white italic">human potential</span> for a technology-driven India.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="flex items-center gap-4 text-slate-600 group cursor-pointer"
            >
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black uppercase tracking-widest">Explore_Modules</span>
                <span className="text-[10px] font-mono opacity-50">SCROLL_01</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#00FFFF]/50 transition-colors animate-bounce">
                <ArrowDown size={16} className="text-[#00FFFF]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cards Section: Redesigned as high-fidelity "Neural Modules" */}
      <section className="px-6 md:px-10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10"
          >
            {cards.map((card, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative h-[420px] rounded-[3rem] bg-[#050505] border border-white/5 overflow-hidden transition-all duration-500 hover:border-[#00FFFF]/30 hover:shadow-[0_20px_60px_rgba(0,255,255,0.05)] cursor-default"
              >
                <div 
                  className="absolute -inset-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none"
                  style={{ background: `radial-gradient(circle at 80% 20%, ${card.color}20, transparent 70%)` }}
                ></div>
                
                <div className="absolute -bottom-10 -right-4 text-[12rem] font-black text-white/[0.02] group-hover:text-white/[0.05] transition-colors leading-none pointer-events-none select-none">
                  0{i + 1}
                </div>

                <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500"
                      style={{ color: card.color, backgroundColor: `${card.color}08` }}
                    >
                      {card.icon}
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] font-black text-slate-700 uppercase tracking-widest mb-1 group-hover:text-[#00FFFF]/50 transition-colors">
                        Status: Active
                      </span>
                      <span className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                        {card.tag}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-[0.9]">
                      {card.title.split(' ').map((word, idx) => (
                        <span key={idx} className={idx === 1 ? `block opacity-80` : "block"} style={{ color: idx === 1 ? card.color : undefined }}>
                          {word}
                        </span>
                      ))}
                    </h3>
                    <p className="text-slate-500 text-lg md:text-xl font-bold leading-tight group-hover:text-slate-200 transition-colors duration-500">
                      {card.text}
                    </p>
                  </div>

                  <button 
                    onClick={() => setActiveModule(card)}
                    className="flex items-center gap-2 group/btn self-start"
                  >
                    <div className="h-[2px] w-8 bg-white/10 group-hover:bg-[#00FFFF]/40 group-hover:w-12 transition-all duration-500"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-700 group-hover:text-[#00FFFF] transition-colors">Learn_More</span>
                    <ChevronRight size={14} className="text-slate-800 group-hover:text-[#00FFFF] transition-colors" />
                  </button>
                </div>

                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00FFFF]/10 to-transparent -translate-y-full group-hover:animate-scan"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-40 mb-20"
          >
            <div className="bg-[#050505] p-10 md:p-24 rounded-[4rem] md:rounded-[6rem] border border-[#00FFFF]/10 relative overflow-hidden flex flex-col items-center justify-center shadow-2xl group">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#00FFFF]/05 blur-[160px] rounded-full group-hover:bg-[#00FFFF]/10 transition-colors duration-1000"></div>
              
              <div className="relative z-10 text-center w-full max-w-6xl mx-auto space-y-12">
                <div className="flex flex-col items-center gap-6">
                   <span className="text-[#00FFFF] font-black uppercase tracking-[0.6em] text-[10px] px-8 py-3 border border-[#00FFFF]/20 rounded-full bg-black/40 backdrop-blur-md shadow-2xl">
                    Our Unified Philosophy
                   </span>
                </div>
                
                <div className="flex flex-col items-center gap-2 md:gap-6">
                  <span className="text-2xl sm:text-4xl md:text-6xl font-black text-white/40 tracking-tighter uppercase leading-none">
                    EDUCATION SHOULD
                  </span>
                  
                  <h4 className="text-[5vw] lg:text-[7rem] font-black text-[#00FFFF] italic glow-cyan tracking-tighter uppercase leading-none group-hover:tracking-tight transition-all duration-1000">
                    PREPARE STUDENTS FOR LIFE
                  </h4>
                  
                  <span className="text-2xl sm:text-4xl md:text-6xl font-black text-white/40 tracking-tighter uppercase leading-none">
                    NOT JUST FOR EXAM.
                  </span>
                </div>

                <div className="flex justify-center gap-3">
                   {[1,2,3,4,5,6].map(i => (
                     <motion.div 
                      key={i} 
                      animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
                      className={`w-1.5 h-1.5 rounded-full ${i === 3 || i === 4 ? 'bg-[#00FFFF]' : 'bg-white/10'}`}
                     ></motion.div>
                   ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        .glow-cyan {
          text-shadow: 0 0 30px rgba(0, 255, 255, 0.4), 0 0 60px rgba(0, 255, 255, 0.2);
        }
        @keyframes scan {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(420px); opacity: 0; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
