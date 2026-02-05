
import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, ExternalLink } from 'lucide-react';

const Founders: React.FC = () => {
  const founders = [
    {
      name: "Ruthvik Mishra",
      role: "Founder",
      desc: "Visionary educator dedicated to bridging the skill gap in India. Expert in mindset engineering and practical learning.",
      // Updated with a high-quality portrait placeholder that fits the brand's premium vibe
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      color: "from-yellow-500/20",
      borderColor: "border-yellow-500/30",
      bgColor: "bg-yellow-400/10",
      links: {
        linkedin: "https://www.linkedin.com/in/ruthvik-mishra-836a16393?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        twitter: "#",
        website: "#"
      }
    },
    {
      name: "Kushagra Shahi",
      role: "Co-Founder",
      desc: "Strategy lead focused on institutional expansion and rural education accessibility across the nation.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
      color: "from-cyan-500/20",
      borderColor: "border-teal-500/30",
      bgColor: "bg-teal-400/10",
      links: {
        linkedin: "#",
        twitter: "#",
        website: "#"
      }
    }
  ];

  return (
    <section id="founders" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold font-heading mb-4"
          >
            The Visionaries
          </motion.h2>
          <p className="text-gray-400">Leading the revolution in Indian education.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-12">
          {founders.map((founder, idx) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative w-full max-w-sm"
            >
              <div className={`glass-panel p-8 rounded-[3rem] border-white/10 h-full flex flex-col items-center text-center group transition-all duration-500 hover:border-teal-500/30 shadow-2xl`}>
                <div className="relative mb-10">
                   {/* Animated Background Glow */}
                   <div className={`absolute -inset-6 bg-gradient-to-br ${founder.color} to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 opacity-50`} />
                   
                   {/* Outer Shield Frame */}
                   <div className={`relative z-10 w-48 h-48 rounded-full p-1.5 border-[3px] ${founder.borderColor} overflow-hidden bg-black shadow-[0_0_40px_rgba(0,0,0,0.5)]`}>
                      <div className={`w-full h-full rounded-full ${founder.bgColor} overflow-hidden relative`}>
                        <img 
                          src={founder.image} 
                          alt={founder.name} 
                          className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-110 group-hover:rotate-2" 
                        />
                        {/* Subtle Overlay for uniformity */}
                        <div className="absolute inset-0 bg-black/5 mix-blend-overlay" />
                      </div>
                   </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-1 font-heading group-hover:text-teal-400 transition-colors">{founder.name}</h3>
                <span className={`font-bold text-sm tracking-[0.2em] uppercase mb-4 ${idx === 0 ? 'text-yellow-400' : 'text-teal-400'}`}>
                  {founder.role}
                </span>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-8 px-2">
                  {founder.desc}
                </p>
                
                <div className="flex gap-4 mt-auto">
                  {Object.entries(founder.links).map(([key, url]) => (
                    <a 
                      key={key}
                      href={url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl bg-white/5 hover:bg-teal-500 text-gray-400 hover:text-black transition-all duration-300 transform hover:rotate-6 active:scale-90"
                    >
                      {key === 'linkedin' && <Linkedin size={18} />}
                      {key === 'twitter' && <Twitter size={18} />}
                      {key === 'website' && <ExternalLink size={18} />}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Founders;
