
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative flex flex-col items-start w-full pt-[100px] md:pt-[140px] px-6 md:px-10 min-h-[40vh] md:min-h-[50vh]">
      <div className="max-w-[1440px] mx-auto w-full relative">
        <div className="flex flex-col z-10 w-full lg:max-w-[1000px]">
          {/* Heading: Forced single lines as requested */}
          <div className="relative flex flex-col font-black tracking-tighter uppercase mb-6">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="whitespace-nowrap overflow-visible"
            >
              <span className="text-[9.5vw] sm:text-6xl md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem] leading-[0.8] text-white inline-block">
                DESH KA <span className="text-[#00FFFF] glow-cyan italic">VIKAAS</span>
              </span>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="whitespace-nowrap overflow-visible mt-2 md:mt-4"
            >
              <span className="text-[9vw] sm:text-5xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] leading-[0.8] text-white inline-block">
                SABKE <span className="text-[#00FFFF] glow-cyan italic">SATH</span>
              </span>
            </motion.div>
          </div>

          {/* Tagline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 md:mt-8 text-sm md:text-xl text-slate-500 max-w-2xl font-medium leading-relaxed"
          >
            Experience the next generation of education. Our AI-powered platform provides cutting-edge learning paths for tomorrow's innovators in India.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
