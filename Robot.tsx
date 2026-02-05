import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useAnimationFrame, AnimatePresence } from 'framer-motion';

const Robot: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(window.innerWidth / 2);
  const mouseY = useMotionValue(window.innerHeight / 2);

  const containerRef = useRef<HTMLDivElement>(null);

  // Springs for smoother, more natural tracking
  const springConfig = { stiffness: 40, damping: 15 };
  const eyeSpringConfig = { stiffness: 80, damping: 25 };
  const lightSpringConfig = { stiffness: 120, damping: 30 };

  // Head and Body rotation - tracks cursor across the screen
  const rotateX = useSpring(useTransform(mouseY, [0, window.innerHeight], [20, -20]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, window.innerWidth], [-25, 25]), springConfig);

  // Eyes movement - subtle but precise
  const eyeX = useSpring(useTransform(mouseX, [0, window.innerWidth], [-6, 6]), eyeSpringConfig);
  const eyeY = useSpring(useTransform(mouseY, [0, window.innerHeight], [-5, 5]), eyeSpringConfig);

  // Dynamic light reflections - simulated metal/glass shimmer reacting to cursor
  const reflectX = useSpring(useTransform(mouseX, [0, window.innerWidth], [0, 100]), lightSpringConfig);
  const reflectY = useSpring(useTransform(mouseY, [0, window.innerHeight], [0, 100]), lightSpringConfig);

  // Rim light effect based on cursor proximity to edges
  const rimLightLeft = useTransform(mouseX, [0, window.innerWidth / 2], [0.8, 0.1]);
  const rimLightRight = useTransform(mouseX, [window.innerWidth / 2, window.innerWidth], [0.1, 0.8]);
  const rimLightTop = useTransform(mouseY, [0, window.innerHeight / 2], [0.6, 0.1]);

  // Proximity glow intensity
  const proximityGlow = useTransform(
    [rotateX, rotateY],
    ([rx, ry]) => `rgba(20, 184, 166, ${0.12 + (Math.abs(Number(rx)) + Math.abs(Number(ry))) / 180})`
  );

  // Continuous subtle bobbing animation
  const time = useMotionValue(0);
  const bobbing = useTransform(time, t => Math.sin(t / 1000) * 8);
  const hoverBobbing = useTransform(time, t => Math.sin(t / 600) * 15);
  
  useAnimationFrame((t) => {
    time.set(t);
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 3000);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-80 h-[500px] perspective-1000 hidden lg:flex items-center justify-center" ref={containerRef}>
      <motion.div
        style={{ 
          rotateX, 
          rotateY, 
          y: isHovered ? hoverBobbing : bobbing,
          transformStyle: 'preserve-3d' 
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full h-full flex items-center justify-center cursor-pointer group"
      >
        <div className="relative scale-110 transition-transform duration-700 group-hover:scale-[1.15]">
          
          {/* Main Metallic Body */}
          <motion.div 
            style={{ 
              backgroundColor: proximityGlow,
              transformStyle: 'preserve-3d',
              boxShadow: useTransform(
                [reflectX, reflectY],
                ([lx, ly]) => `inset 0 0 40px rgba(0,0,0,0.8), 0 0 ${Number(lx)/2}px rgba(20, 184, 166, 0.1)`
              )
            }}
            className="w-36 h-52 bg-zinc-900 rounded-[3.5rem] border-2 border-teal-500/30 shadow-[0_0_60px_rgba(20,184,166,0.05)] relative overflow-hidden"
          >
             {/* Base Specular Highlight (Soft) */}
             <motion.div 
               className="absolute inset-0 opacity-50 pointer-events-none"
               style={{
                 background: useTransform(
                   [reflectX, reflectY],
                   ([lx, ly]) => `radial-gradient(circle at ${lx}% ${ly}%, rgba(94, 234, 212, 0.35) 0%, transparent 70%)`
                 )
               }}
             />

             {/* Hot Spot Specular (Sharp Metallic Glint) */}
             <motion.div 
               className="absolute inset-0 opacity-80 pointer-events-none"
               style={{
                 background: useTransform(
                   [reflectX, reflectY],
                   ([lx, ly]) => `radial-gradient(circle at ${lx}% ${ly}%, rgba(255, 255, 255, 0.4) 0%, rgba(94, 234, 212, 0.1) 10%, transparent 25%)`
                 )
               }}
             />

             {/* Rim Lighting (Left Edge) */}
             <motion.div 
               className="absolute inset-y-0 left-0 w-4 pointer-events-none"
               style={{
                 background: useTransform(rimLightLeft, v => `linear-gradient(to right, rgba(94, 234, 212, ${v}), transparent)`)
               }}
             />

             {/* Rim Lighting (Right Edge) */}
             <motion.div 
               className="absolute inset-y-0 right-0 w-4 pointer-events-none"
               style={{
                 background: useTransform(rimLightRight, v => `linear-gradient(to left, rgba(94, 234, 212, ${v}), transparent)`)
               }}
             />
             
             {/* Top Surface Light */}
             <div className="absolute top-8 left-1/2 -translate-x-1/2 w-20 h-2 bg-teal-500/10 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full bg-teal-400/30 blur-sm"
                />
             </div>
             
             {/* Core Light Component */}
             <motion.div 
                animate={{ 
                  opacity: [0.3, 0.7, 0.3], 
                  scale: isHovered ? [1.1, 1.3, 1.1] : [1, 1.15, 1],
                  filter: isHovered ? 'blur(24px)' : 'blur(16px)'
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-teal-400/15 rounded-full"
             />
             
             {/* Internal Hardware Silhouettes */}
             <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-10 pointer-events-none">
                <div className="w-16 h-1 border border-teal-400" />
                <div className="w-12 h-1 border border-teal-400" />
                <div className="w-20 h-1 border border-teal-400" />
             </div>
          </motion.div>
          
          {/* Articulated Head */}
          <motion.div 
            className="absolute -top-36 left-1/2 -translate-x-1/2 w-36 h-32 bg-zinc-800 rounded-[3.5rem] border-2 border-teal-300/30 shadow-2xl overflow-hidden"
            style={{ 
              transformStyle: 'preserve-3d',
              rotateY: useTransform(rotateY, (v) => v * 0.35), 
              rotateX: useTransform(rotateX, (v) => v * 0.35),
              z: 60 
            }}
          >
            {/* Glossy Screen Reflection with Curvature Simulation */}
            <motion.div 
               className="absolute inset-0 opacity-40 pointer-events-none"
               style={{
                 background: useTransform(
                   [reflectX, reflectY],
                   ([lx, ly]) => {
                     const angle = (Number(lx) + Number(ly)) / 2;
                     return `linear-gradient(${angle}deg, transparent 10%, rgba(255, 255, 255, 0.1) 40%, rgba(94, 234, 212, 0.25) 50%, rgba(255, 255, 255, 0.1) 60%, transparent 90%)`;
                   }
                 )
               }}
            />

            {/* Eyes - Reactive Tracking */}
            <div className="absolute top-14 left-0 w-full flex justify-center gap-8 px-4">
                <div className="w-11 h-11 rounded-full bg-black/90 border border-teal-400/20 flex items-center justify-center relative overflow-hidden">
                    <motion.div 
                      style={{ x: eyeX, y: eyeY }}
                      animate={{ 
                        scale: isHovered ? 1.3 : 1,
                        boxShadow: isHovered ? '0 0 25px #2dd4bf' : '0 0 10px #2dd4bf'
                      }}
                      className="w-4 h-4 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] relative" 
                    >
                      <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full opacity-80" />
                    </motion.div>
                </div>
                <div className="w-11 h-11 rounded-full bg-black/90 border border-teal-400/20 flex items-center justify-center relative overflow-hidden">
                    <motion.div 
                      style={{ x: eyeX, y: eyeY }}
                      animate={{ 
                        scale: isHovered ? 1.3 : 1,
                        boxShadow: isHovered ? '0 0 25px #2dd4bf' : '0 0 10px #2dd4bf'
                      }}
                      className="w-4 h-4 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] relative" 
                    >
                      <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full opacity-80" />
                    </motion.div>
                </div>
            </div>

            {/* Mouth / Status Indicator */}
            <motion.div 
              animate={{ 
                width: isHovered ? '45%' : '25%',
                backgroundColor: isHovered ? 'rgba(94, 234, 212, 0.9)' : 'rgba(94, 234, 212, 0.4)',
                opacity: [0.6, 1, 0.6]
              }}
              transition={{ opacity: { duration: 2, repeat: Infinity } }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 h-1 rounded-full shadow-[0_0_10px_rgba(20,184,166,0.3)]" 
            />
          </motion.div>

          {/* Shoulders / Articulation Points with Metallic Glow */}
          <motion.div 
            style={{ 
              opacity: useTransform([reflectX], ([lx]) => 0.4 + (100 - Number(lx)) / 200)
            }}
            className="absolute -left-10 top-14 w-12 h-16 bg-zinc-900 rounded-full border border-teal-500/10 shadow-lg" 
          />
          <motion.div 
            style={{ 
              opacity: useTransform([reflectX], ([lx]) => 0.4 + Number(lx) / 200)
            }}
            className="absolute -right-10 top-14 w-12 h-16 bg-zinc-900 rounded-full border border-teal-500/10 shadow-lg" 
          />
        </div>

        {/* Dynamic Interactive Speech Bubble */}
        <AnimatePresence>
          {showPopup && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40, x: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="absolute -top-48 -right-56 w-64 glass-panel p-6 rounded-[2.5rem] border-teal-500/30 text-teal-400 font-bold text-sm shadow-[0_30px_100px_rgba(0,0,0,0.9)] backdrop-blur-2xl z-50"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-lg tracking-tight">Namaskar!</span>
                </div>
                <span className="text-gray-400 font-medium leading-relaxed">
                  I'm the Edunetic AI. I track the future of education. Ready to start?
                </span>
                <button className="mt-2 bg-teal-500 text-black py-2.5 rounded-xl text-xs font-black hover:bg-teal-400 transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] active:scale-95">
                  ASK ME ANYTHING
                </button>
              </div>
              <div className="absolute -bottom-2 left-10 w-6 h-6 bg-zinc-900 border-r border-b border-teal-500/20 rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Robot;