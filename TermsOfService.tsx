
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Scale, FileText } from 'lucide-react';

const TermsOfService: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing Edunetic India, you agree to be bound by these futuristic terms. We aim for transparency and progress. If you disagree, you may not access our neural network of learning resources."
    },
    {
      title: "2. Eligibility",
      content: "Our platform is designed for the youth of India. Users under 18 must have parental consent. We promote 'Desh Ka Vikaas Sabke Saath', meaning our resources are open to all, provided they maintain platform integrity."
    },
    {
      title: "3. Content & Intellectual Property",
      content: "All course materials, including AI-generated insights and proprietary frameworks like 'Mindset Engineering', are owned by Edunetic India. Personal use is encouraged; commercial redistribution is a breach of our digital ethics."
    },
    {
      title: "4. Payments & Refunds",
      content: "Premium bootcamps are subject to a 7-day 'No Questions Asked' satisfaction guarantee. We believe in value-first education. Refunds after this period are evaluated on a case-by-step basis of progress."
    },
    {
      title: "5. Code of Conduct",
      content: "No rote learning! We expect students to engage critically. Harassment in community forums or misuse of our AI Copilot will result in immediate termination of the user's access profile."
    },
    {
      title: "6. Jurisdiction",
      content: "Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Lucknow, Uttar Pradesh, India."
    }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative glass-panel w-full max-w-4xl max-h-[85vh] overflow-hidden rounded-[3rem] border-teal-500/20 shadow-2xl"
        >
          <div className="flex flex-col h-full">
            <div className="p-8 border-b border-white/5 bg-teal-500/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-400">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-heading">Terms of Service</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Last Updated: May 2024</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white">
                <X size={28} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-400 leading-relaxed text-lg">
                  Welcome to Edunetic India. Before you dive into our futuristic learning environment, please review our governing principles. These are designed to protect our community and ensure the highest quality of education.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {sections.map((section, i) => (
                  <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-teal-500/30 transition-all group">
                    <div className="flex items-center gap-2 mb-4">
                       <Scale size={18} className="text-teal-400 opacity-50 group-hover:opacity-100 transition-opacity" />
                       <h4 className="font-bold text-lg text-white group-hover:text-teal-400 transition-colors">{section.title}</h4>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{section.content}</p>
                  </div>
                ))}
              </div>

              <div className="p-8 rounded-[2rem] bg-teal-500/5 border border-teal-500/20 text-center">
                 <FileText size={40} className="text-teal-400 mx-auto mb-4 opacity-50" />
                 <h4 className="text-xl font-bold mb-2">Have questions about these terms?</h4>
                 <p className="text-gray-400 text-sm mb-6">Our legal AI is here to clarify any complex jargon. Reach out to our support team.</p>
                 <button onClick={onClose} className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-10 py-3 rounded-xl transition-all shadow-xl">
                   I Understand & Accept
                 </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TermsOfService;
