
import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
      className="bg-black text-slate-400 pt-20 pb-16 relative overflow-hidden border-t border-white/10"
    >
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00FFFF]/5 blur-[150px] rounded-full translate-x-1/4 translate-y-1/4"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2 space-y-10">
            <div className="flex items-center gap-4">
              <img 
                src="https://i.ibb.co/mF9CB7Jg/Symmetrical-Educational-Logo-with-Book-and-Rays-1-removebg-preview.png" 
                alt="Edunetic India" 
                className="w-16 h-16 object-contain brightness-125 drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]"
              />
              <div>
                <span className="text-3xl font-extrabold text-white block">Edunetic India</span>
                <span className="text-xs uppercase tracking-[0.3em] text-[#00FFFF] font-bold">DESH KA VIKAAS SABKE SATH</span>
              </div>
            </div>
            <p className="max-w-xl text-xl leading-relaxed text-slate-400">
              Reforming the Indian education system by bridging the rural–urban gap and preparing students for the real world through activity-based learning.
            </p>
            <div className="flex gap-5">
              <a 
                href="https://www.instagram.com/eduneticindia/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00FFFF] hover:text-black transition-all"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/people/Edunetic-India/61585025750311/#" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00FFFF] hover:text-black transition-all"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-white font-bold text-xl tracking-tight">Reach Out</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-center">
                <Mail size={22} className="text-[#00FFFF]" />
                <span className="text-lg">eduneticindia@zohomail.in</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone size={22} className="text-[#00FFFF]" />
                <span className="text-lg">+91 6394 397 986</span>
              </li>
              <li className="flex gap-4 items-center">
                <MapPin size={22} className="text-[#00FFFF]" />
                <span className="text-lg">India</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-base font-medium relative z-10">
        <p>© 2025 Edunetic India. Reforming Indian Classrooms.</p>
        <div className="flex gap-10">
          <button onClick={() => onNavigate?.('privacy')} className="hover:text-[#00FFFF] transition-colors">Privacy Policy</button>
          <button onClick={() => onNavigate?.('terms')} className="hover:text-[#00FFFF] transition-colors">Terms of Service</button>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
