
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Info, Users, Mail, Compass } from 'lucide-react';

interface MobileBottomNavProps {
  onNavigate: (page: any) => void;
  currentPage: string;
}

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onNavigate, currentPage }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'about', label: 'About', icon: <Info size={18} /> },
    { id: 'team', label: 'Team', icon: <Users size={18} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={18} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 z-[100] w-full">
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-black/90 backdrop-blur-3xl border-t border-white/10 rounded-t-[1.5rem] p-4 pb-8 flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.8)]"
      >
        <div className="flex flex-1 items-center justify-around pr-4">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="relative flex flex-col items-center justify-center flex-1 h-12 group"
              >
                <div className={`transition-all duration-300 ${isActive ? 'text-[#00FFFF] -translate-y-1' : 'text-slate-500'}`}>
                  {item.icon}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-wider mt-1 transition-all duration-300 ${isActive ? 'text-[#00FFFF]' : 'text-slate-500'}`}>
                  {item.label}
                </span>
                
                {isActive && (
                  <motion.div 
                    layoutId="activeTabMobile"
                    className="absolute -bottom-1 w-1 h-1 bg-[#00FFFF] rounded-full shadow-[0_0_10px_#00FFFF]"
                  />
                )}
              </button>
            );
          })}
        </div>
        
        <button 
          onClick={() => onNavigate('courses')}
          className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex flex-col items-center justify-center text-black shadow-[0_0_20px_rgba(0,255,255,0.3)] shrink-0"
        >
          <Compass size={24} className="animate-spin-slow" />
          <span className="text-[7px] font-black mt-0.5">VAULT</span>
        </button>
      </motion.div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MobileBottomNav;
