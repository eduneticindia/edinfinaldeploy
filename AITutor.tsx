
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Loader2, BookOpen, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AITutor: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Namaskar! I am your AI Copilot. How can I assist you with today\'s lecture?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: "You are the Edunetic India AI Copilot. Your role is to act as a mentor for Indian students. Be concise, futuristic, and encouraging. Use simple analogies. If asked about Vedic Science, reference the wisdom of Omkar Dutta (Phenomenal PABLO). Focus heavily on practical application of skills.",
          temperature: 0.7,
        },
      });

      const aiText = response.text || "I'm experiencing a neural lag. Try again?";
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Connection drop. Try again!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "Explain this concept simply",
    "How to use this for a startup?",
    "Real-world examples in India"
  ];

  return (
    <div className={`flex flex-col h-full ${embedded ? 'w-full' : 'glass-panel border-teal-500/20'}`}>
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-teal-500/5">
        <div className="flex items-center gap-2">
          <BrainCircuit size={20} className="text-teal-400" />
          <span className="font-bold text-sm tracking-widest uppercase">Copilot AI</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] text-gray-400 font-bold">READY</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[90%] p-3 rounded-2xl text-xs leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-teal-600 text-white rounded-tr-none' 
                : 'bg-white/5 border border-white/10 text-gray-300 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 size={12} className="animate-spin text-teal-400" />
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Processing</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black/20 border-t border-white/10 space-y-3">
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button 
              key={s}
              onClick={() => { setInput(s); }}
              className="text-[10px] bg-white/5 hover:bg-teal-500/10 border border-white/5 hover:border-teal-500/30 px-2 py-1 rounded-full text-gray-400 transition-all"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs outline-none focus:border-teal-500 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-teal-500 hover:text-teal-400 disabled:opacity-50 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
