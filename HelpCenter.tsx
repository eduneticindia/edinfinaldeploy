
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, MessageSquare, Search, ChevronDown, Sparkles, Loader2, Send } from 'lucide-react';
import { FAQS } from '../constants';
import { GoogleGenAI } from "@google/genai";

const HelpCenter: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  if (!isOpen) return null;

  const askAiSupport = async () => {
    if (!aiInput.trim() || isAiLoading) return;
    setIsAiLoading(true);
    setAiResponse('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: aiInput,
        config: {
          systemInstruction: "You are the Edunetic India Support AI. Help users with platform-related queries. If it's about courses, point them to our 'Free Hub' or 'Skill Vault'. Always mention our founder Ruthvik Mishra's vision of 'Desh Ka Vikaas Sabke Saath' if relevant. Be polite, futuristic, and helpful.",
        }
      });
      setAiResponse(response.text || "I couldn't process that. Please try again.");
    } catch (error) {
      setAiResponse("Connectivity issues. Please try again later.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          className="relative glass-panel w-full max-w-5xl h-[90vh] rounded-[3.5rem] border-teal-500/30 overflow-hidden shadow-[0_0_100px_rgba(20,184,166,0.1)]"
        >
          <div className="flex flex-col h-full md:flex-row">
            {/* Sidebar / AI Chat */}
            <div className="w-full md:w-80 lg:w-96 bg-zinc-950/80 border-r border-white/10 p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-10">
                 <div className="p-3 bg-teal-500/20 rounded-2xl text-teal-400">
                    <Sparkles size={24} />
                 </div>
                 <h3 className="text-xl font-bold font-heading">AI Assistant</h3>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar pr-2 mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-400 leading-relaxed">
                   Ask me anything about Edunetic India, our courses, or your learning path!
                </div>
                {aiResponse && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-xs text-teal-100 leading-relaxed"
                  >
                    {aiResponse}
                  </motion.div>
                )}
              </div>

              <div className="relative mt-auto">
                <textarea 
                  rows={3}
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 pr-12 text-sm outline-none focus:border-teal-500 transition-all resize-none"
                />
                <button 
                  onClick={askAiSupport}
                  disabled={isAiLoading}
                  className="absolute right-3 bottom-3 p-2 bg-teal-500 rounded-xl text-black hover:bg-teal-400 transition-all disabled:opacity-50"
                >
                  {isAiLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
              <button onClick={onClose} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
                <X size={32} />
              </button>

              <div className="max-w-3xl">
                <h2 className="text-4xl font-bold font-heading mb-4">Help Center</h2>
                <p className="text-gray-400 mb-12">Search our FAQs or submit a ticket for human assistance.</p>

                <div className="relative mb-12">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                   <input className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-teal-500 transition-all" placeholder="Search topics..." />
                </div>

                <div className="space-y-4 mb-20">
                   <h3 className="text-lg font-bold uppercase tracking-widest text-teal-500/60 mb-6">Common Questions</h3>
                   {FAQS.map((faq, i) => (
                     <div key={i} className="border border-white/10 rounded-2xl overflow-hidden">
                       <button 
                         onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                         className="w-full p-5 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                       >
                         <span className="font-medium">{faq.question}</span>
                         <ChevronDown className={`transition-transform ${activeFaq === i ? 'rotate-180 text-teal-400' : ''}`} />
                       </button>
                       <AnimatePresence>
                         {activeFaq === i && (
                           <motion.div 
                             initial={{ height: 0 }}
                             animate={{ height: 'auto' }}
                             exit={{ height: 0 }}
                             className="overflow-hidden"
                           >
                             <div className="p-5 pt-0 text-gray-400 text-sm leading-relaxed bg-white/5">
                               {faq.answer}
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>
                     </div>
                   ))}
                </div>

                <div className="glass-panel p-10 rounded-[3rem] border-white/10">
                  <div className="flex items-center gap-4 mb-8">
                     <MessageSquare className="text-teal-400" />
                     <h3 className="text-2xl font-bold">Submit a Ticket</h3>
                  </div>

                  {!isFormSubmitted ? (
                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsFormSubmitted(true); }}>
                      <div className="grid md:grid-cols-2 gap-6">
                        <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Full Name" />
                        <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Email Address" />
                      </div>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500 appearance-none">
                         <option className="bg-zinc-900">General Inquiry</option>
                         <option className="bg-zinc-900">Course Access Issue</option>
                         <option className="bg-zinc-900">Payment Help</option>
                         <option className="bg-zinc-900">Partnership Request</option>
                      </select>
                      <textarea rows={4} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500 resize-none" placeholder="Describe your issue..." />
                      <button className="w-full bg-teal-600 hover:bg-teal-500 py-4 rounded-xl font-bold transition-all shadow-xl">Send Ticket</button>
                    </form>
                  ) : (
                    <div className="text-center py-10">
                       <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                          <HelpCircle size={32} className="text-black" />
                       </div>
                       <h4 className="text-2xl font-bold mb-2">Ticket Received!</h4>
                       <p className="text-gray-400 text-sm">We'll get back to you within 24 neural cycles (hours).</p>
                       <button onClick={() => setIsFormSubmitted(false)} className="mt-8 text-teal-400 font-bold hover:underline">Send another one?</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default HelpCenter;
