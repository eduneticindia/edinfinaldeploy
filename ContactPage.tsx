
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Terminal, Activity, CheckCircle, Sparkles, MessageSquare, Clock, ShieldCheck } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  const processSteps = [
    { icon: <MessageSquare size={18} />, title: "Message Received", desc: "Our neural core logs your inquiry instantly." },
    { icon: <Activity size={18} />, title: "Strategy Review", desc: "Founders analyze the most effective way to assist." },
    { icon: <Clock size={18} />, title: "Direct Connect", desc: "A response is dispatched within 24 hours." }
  ];

  return (
    <div className="pt-32 lg:pt-48 pb-32 lg:pb-52 min-h-screen bg-black relative overflow-hidden selection:bg-cyan-400/30">
      {/* Premium Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-cyan-500/5 blur-[250px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-500/5 blur-[200px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#00FFFF 1px, transparent 0)', backgroundSize: '60px 60px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32">
          
          {/* Left Side: Brand Narrative & Process */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[#00FFFF] text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                <ShieldCheck size={14} /> SECURE_CONNECTION
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-white leading-[0.8] uppercase tracking-tighter">
                GET IN <br />
                <span className="text-[#00FFFF] italic glow-cyan">TOUCH.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 font-bold max-w-xl leading-snug">
                Have a query or a vision to discuss? Send us a <span className="text-white">Neural Dispatch</span> and let's build the future together.
              </p>
            </motion.div>

            {/* Process Timeline */}
            <div className="space-y-8 pt-8">
              <h3 className="text-xs font-black text-slate-700 uppercase tracking-[0.5em] mb-10">What_Happens_Next</h3>
              <div className="space-y-10 relative">
                {/* Connecting Vertical Line */}
                <div className="absolute left-7 top-2 bottom-2 w-[1px] bg-white/5"></div>
                
                {processSteps.map((step, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex gap-8 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#050505] border border-white/5 flex items-center justify-center text-slate-600 group-hover:text-[#00FFFF] group-hover:border-[#00FFFF]/30 transition-all z-10 relative">
                      {step.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-white font-black uppercase text-lg tracking-tight group-hover:text-[#00FFFF] transition-colors">{step.title}</h4>
                      <p className="text-slate-500 font-bold text-sm">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Clean Form Terminal */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#050505] border border-white/10 rounded-[4rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group/form"
            >
              {/* Form Scan Effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF]/20 to-transparent -translate-y-full group-hover/form:animate-scan pointer-events-none"></div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    <div className="space-y-2">
                       <div className="flex items-center gap-2">
                          <Terminal size={14} className="text-[#00FFFF] opacity-50" />
                          <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Communication_Portal</span>
                       </div>
                       <h3 className="text-3xl font-black text-white uppercase tracking-tight">SEND DISPATCH</h3>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest ml-4">Full_Name</label>
                        <input 
                          required 
                          placeholder="Your Identity" 
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00FFFF]/50 focus:bg-white/10 transition-all font-bold placeholder:text-slate-800"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest ml-4">Email_Address</label>
                        <input 
                          required 
                          type="email"
                          placeholder="Link@Protocol.com" 
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00FFFF]/50 focus:bg-white/10 transition-all font-bold placeholder:text-slate-800"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest ml-4">Inquiry_Type</label>
                        <select className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00FFFF]/50 focus:bg-white/10 transition-all font-bold cursor-pointer appearance-none">
                          <option className="bg-black">General Inquiry</option>
                          <option className="bg-black">School Partnership</option>
                          <option className="bg-black">Career Inquiry</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-700 uppercase tracking-widest ml-4">Mission_Details</label>
                        <textarea 
                          required 
                          rows={4}
                          placeholder="Brief mission details..." 
                          className="w-full bg-white/5 border border-white/5 rounded-3xl px-6 py-5 text-white outline-none focus:border-[#00FFFF]/50 focus:bg-white/10 transition-all font-bold placeholder:text-slate-800 resize-none"
                        ></textarea>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full h-20 rounded-2xl bg-[#00FFFF] text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#00FFFF]/10 group/btn"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                          <span>PROCESSING...</span>
                        </div>
                      ) : (
                        <>
                          TRANSMIT DATA <Send size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-20 flex flex-col items-center text-center space-y-8"
                  >
                    <div className="w-24 h-24 rounded-full bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center text-[#00FFFF] shadow-[0_0_40px_rgba(0,255,255,0.2)]">
                      <CheckCircle size={48} strokeWidth={2.5} className="animate-pulse" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-4xl font-black text-white uppercase tracking-tighter">DATA TRANSMITTED</h3>
                      <p className="text-slate-500 font-bold max-w-xs mx-auto">Your dispatch has successfully entered our communication nodes.</p>
                    </div>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-[#00FFFF] text-[10px] font-black uppercase tracking-[0.4em] hover:underline"
                    >
                      Send_New_Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .glow-cyan {
          text-shadow: 0 0 40px rgba(0, 255, 255, 0.5);
        }
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(600px); opacity: 0; }
        }
        .group\\/form:hover .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ContactPage;
