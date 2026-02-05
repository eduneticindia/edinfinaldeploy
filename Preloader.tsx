
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [stage, setStage] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const companyName = "EDUNETIC INDIA";
  const tagline = "DESH KA VIKAAS SABKE SATH";

  const systemLogs = [
    "INITIALIZING_NEURAL_KERNEL_V4.2.0...",
    "ESTABLISHING_SECURE_HANDSHAKE...",
    "LOADING_EXPERIENTIAL_LEARNING_MODULES...",
    "SYNCING_ACTIVITY_PEDAGOGY_DB...",
    "BYPASSING_LEGACY_EDUCATION_BLOCKS...",
    "DECODING_FUTURE_INDIA_BLUEPRINTS...",
    "ACTIVATING_AI_COPILOT_INTERFACE...",
    "OPTIMIZING_KINETIC_ENGAGEMENT_LAYERS...",
    "SYSTEM_STABILIZED_READY_FOR_DEPLOYMENT."
  ];

  useEffect(() => {
    const totalDuration = 4500; // 4.5 seconds for a cinematic feel
    const intervalTime = 40;
    const increment = 100 / (totalDuration / intervalTime);

    const timer = setInterval(() => {
      setPercent((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Stage control for logs
    const logInterval = setInterval(() => {
      setStage((prev) => {
        if (prev < systemLogs.length - 1) {
          setLogs(old => [...old.slice(-4), systemLogs[prev]]);
          return prev + 1;
        }
        return prev;
      });
    }, 450);

    return () => {
      clearInterval(timer);
      clearInterval(logInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[1000] bg-[#020202] flex flex-col items-center justify-center overflow-hidden font-['Plus_Jakarta_Sans']">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.08]" 
          style={{ 
            backgroundImage: 'linear-gradient(#00FFFF 1px, transparent 1px), linear-gradient(90deg, #00FFFF 1px, transparent 1px)', 
            backgroundSize: '50px 50px',
            transform: `perspective(1000px) rotateX(60deg) translateY(${percent * 0.5}px)` 
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202]"></div>
      </div>

      {/* Vertical Scanlines */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>

      <div className="relative z-20 flex flex-col items-center w-full max-w-4xl px-6">
        
        {/* Cinematic Logo Reveal */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, filter: 'blur(20px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative mb-16"
        >
          {/* Outer Rotating HUD Rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-16 border border-[#00FFFF]/10 rounded-full border-dashed"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-20 border border-[#00FFFF]/5 rounded-full"
          />

          <div className="absolute inset-0 bg-[#00FFFF] blur-[100px] opacity-10 animate-pulse"></div>
          
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              filter: ["hue-rotate(0deg)", "hue-rotate(45deg)", "hue-rotate(0deg)"]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <img 
              src="https://i.ibb.co/mF9CB7Jg/Symmetrical-Educational-Logo-with-Book-and-Rays-1-removebg-preview.png" 
              alt="Logo"
              className="w-32 h-32 md:w-56 md:h-56 object-contain brightness-150 drop-shadow-[0_0_30px_rgba(0,255,255,0.4)]"
            />
            
            {/* Holographic Glitch Overlay */}
            <motion.div 
              animate={{ 
                x: [-2, 2, -1, 3, 0],
                opacity: [0, 0.3, 0, 0.5, 0]
              }}
              transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 1 }}
              className="absolute inset-0 mix-blend-screen pointer-events-none"
            >
              <img 
                src="https://i.ibb.co/mF9CB7Jg/Symmetrical-Educational-Logo-with-Book-and-Rays-1-removebg-preview.png" 
                className="w-full h-full object-contain filter invert opacity-50"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Text Presentation */}
        <div className="text-center space-y-6">
          <div className="flex flex-col items-center">
            <motion.h1 
              initial={{ letterSpacing: '0em', opacity: 0 }}
              animate={{ letterSpacing: '0.4em', opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-4xl md:text-8xl font-black text-[#00FFFF] uppercase tracking-tighter glow-cyan leading-none mb-4"
              style={{ textShadow: '0 0 40px rgba(0,255,255,0.6)' }}
            >
              {companyName}
            </motion.h1>
            
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, delay: 1 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="text-[10px] md:text-lg font-black text-white/80 uppercase tracking-[0.8em] md:tracking-[1em] whitespace-nowrap pl-[0.8em]"
            >
              {tagline}
            </motion.p>
          </div>
        </div>

        {/* Technical Data Readout */}
        <div className="mt-20 w-full max-w-lg flex flex-col gap-8">
          
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 font-mono overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-[#00FFFF]/20"></div>
            <div className="flex flex-col gap-2">
              <AnimatePresence mode="popLayout">
                {logs.map((log, i) => (
                  <motion.div
                    key={log}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-3"
                  >
                    <span className="text-[#00FFFF] text-[8px]">{'>'}</span>
                    <span className="text-white/40 text-[9px] uppercase tracking-widest">{log}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end mb-2">
               <div className="space-y-1">
                 <div className="text-[8px] font-black text-white/40 uppercase tracking-[0.4em]">Boot_Sequence</div>
                 <div className="text-[10px] font-black text-[#00FFFF] uppercase tracking-widest">
                   {percent < 30 ? 'Gathering_Assets' : percent < 70 ? 'Linking_Neural_Network' : 'Finalizing_Sync'}
                 </div>
               </div>
               <div className="text-3xl font-black text-white tracking-tighter">
                 {Math.round(percent)}%
               </div>
            </div>
            
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]">
              <motion.div 
                className="h-full bg-[#00FFFF] rounded-full"
                animate={{ width: `${percent}%` }}
                style={{ boxShadow: '0 0 20px #00FFFF' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative HUD Elements */}
      <div className="fixed top-12 left-12 flex flex-col gap-4 opacity-30">
        <div className="w-12 h-1 bg-[#00FFFF]"></div>
        <div className="w-8 h-1 bg-white"></div>
        <div className="w-16 h-1 bg-[#00FFFF]"></div>
      </div>

      <div className="fixed bottom-12 right-12 flex flex-col items-end gap-2 opacity-30 text-[8px] font-mono text-white/40">
        <span>LATENCY: 14MS</span>
        <span>PACKET_LOSS: 0%</span>
        <span>V_CORE: 1.25V</span>
      </div>

      <style>{`
        .glow-cyan {
          text-shadow: 0 0 30px rgba(0, 255, 255, 0.4), 0 0 60px rgba(0, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default Preloader;
