
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../constants';

interface NavbarProps {
  onNavigate: (page: 'home' | 'about' | 'courses' | 'partner' | 'team' | 'contact' | 'privacy' | 'terms') => void;
  currentPage: 'home' | 'about' | 'courses' | 'partner' | 'team' | 'contact' | 'privacy' | 'terms';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const handleNavClick = (e: React.MouseEvent, href: string, label: string) => {
    e.preventDefault();
    if (label === 'ABOUT US') onNavigate('about');
    else if (label === 'HOME') onNavigate('home');
    else if (label === 'COURSES') onNavigate('courses');
    else if (label === 'PARTNER') onNavigate('partner');
    else if (label === 'TEAM') onNavigate('team');
    else if (label === 'CONTACT') onNavigate('contact');
  };

  return (
    <>
      {/* MOBILE UNIFIED NAVBAR (Screen < 1024px) */}
      <div className="lg:hidden fixed top-0 left-0 w-full z-[150] px-4 py-3">
        <nav className="h-16 bg-black/80 backdrop-blur-3xl border border-[#00FFFF]/30 rounded-2xl flex items-center justify-between px-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img 
              src="https://i.ibb.co/mF9CB7Jg/Symmetrical-Educational-Logo-with-Book-and-Rays-1-removebg-preview.png" 
              alt="Logo" 
              className="w-10 h-10 object-contain brightness-125"
            />
            <h1 className="text-sm font-black tracking-tighter text-[#00FFFF] uppercase">
              EDUNETIC <span className="block text-[8px] opacity-60">INDIA</span>
            </h1>
          </div>

          <button 
            onClick={() => onNavigate('courses')}
            className="h-10 bg-[#00FFFF] text-black px-4 rounded-xl text-[10px] font-black flex items-center gap-2 shadow-lg shadow-[#00FFFF]/20 active:scale-95 transition-all"
          >
            JOIN WAITLIST <ArrowRight size={12} strokeWidth={3} />
          </button>
        </nav>
      </div>

      {/* LAPTOP/DESKTOP SEPARATE ISLANDS (Screen >= 1024px) - LOCKED WITHOUT 7777 */}
      <div className="hidden lg:block">
        <div className="fixed top-[15px] left-[15px] z-[50] w-auto">
          <nav className="h-14 bg-black/60 backdrop-blur-2xl border border-[#00FFFF]/30 rounded-full flex items-center px-5 shadow-2xl shadow-[#00FFFF]/10 overflow-hidden relative">
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 relative z-10 shrink-0 cursor-pointer hover:opacity-80 transition-opacity border-r border-white/10 pr-4"
            >
              <img 
                src="https://i.ibb.co/mF9CB7Jg/Symmetrical-Educational-Logo-with-Book-and-Rays-1-removebg-preview.png" 
                alt="Edunetic India" 
                className="w-8 h-8 object-contain brightness-125"
              />
              <h1 className="text-xl font-black tracking-tighter text-[#00FFFF] whitespace-nowrap uppercase">
                EDUNETIC INDIA
              </h1>
            </div>

            <div className="flex items-center gap-5 pl-5 relative z-10 h-full">
              {NAV_LINKS.map((link) => {
                const isActive = (link.label === 'ABOUT US' && currentPage === 'about') || 
                                 (link.label === 'HOME' && currentPage === 'home') ||
                                 (link.label === 'COURSES' && currentPage === 'courses') ||
                                 (link.label === 'TEAM' && currentPage === 'team') ||
                                 (link.label === 'CONTACT' && currentPage === 'contact') ||
                                 (link.label === 'PARTNER' && currentPage === 'partner');
                return (
                  <a 
                    key={link.label} 
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.label)}
                    className={`text-[11px] font-black transition-all uppercase tracking-[0.15em] relative group/link whitespace-nowrap h-full flex items-center ${
                      isActive ? 'text-[#00FFFF]' : 'text-slate-400 hover:text-[#00FFFF]'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-2 left-0 h-[2.5px] bg-[#00FFFF] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover/link:w-full'}`}></span>
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="fixed top-[15px] right-[15px] z-[50]">
          <button 
            onClick={() => onNavigate('courses')}
            className="h-14 bg-[#00FFFF] text-black px-8 rounded-full text-xs font-black hover:bg-white hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-lg shadow-[#00FFFF]/30 group/btn border border-[#00FFFF]/50"
          >
            <span>JOIN WAITLIST</span>
            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" strokeWidth={4} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
