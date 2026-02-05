
import React, { useState } from 'react';
import { FileText, Scale, Zap, Terminal, X } from 'lucide-react';

interface TermsOfServicePageProps {
  onAdminUnlock: () => void;
}

const TermsOfServicePage: React.FC<TermsOfServicePageProps> = ({ onAdminUnlock }) => {
  const [clickCount, setClickCount] = useState(0);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');

  const handleSecretTrigger = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 5) {
      setShowLogin(true);
      setClickCount(0);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'edunetic2025') {
      onAdminUnlock();
      setShowLogin(false);
      setPassword('');
    } else {
      alert('ACCESS DENIED: Neural Signature Mismatch.');
      setPassword('');
    }
  };

  return (
    <div className="pt-40 pb-32 min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-purple-600/5 to-transparent blur-[120px] -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[2px] bg-[#00FFFF]"></div>
            <div className="text-[#00FFFF] text-xs font-black uppercase tracking-[0.4em]">Service Protocol</div>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter mb-8">
            TERMS OF <span className="text-[#00FFFF]">SERVICE</span>
          </h1>
          <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">Protocol Revision: v2.2.0 | Infrastructure: Cloud Native</p>
        </div>

        <div className="space-y-16 text-slate-400 font-medium leading-relaxed">
          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <Zap className="text-[#00FFFF]" size={24} /> 1.0 Acceptance
            </h2>
            <p>
              By accessing Edunetic India's platforms, institutions and users agree to be bound by these Terms of Service. 
              Our service operates as a curriculum enhancement layer intended for educational purposes only.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <FileText className="text-[#00FFFF]" size={24} /> 2.0 License Scope
            </h2>
            <p>
              Edunetic grants a non-exclusive, non-transferable license to partner schools to use our proprietary activities 
              and digital modules within their physical campus boundaries for the duration of the contract.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <Scale className="text-[#00FFFF]" size={24} /> 3.0 Liability
            </h2>
            <p>
              While we strive for 100% curriculum alignment with CBSE standards, final academic responsibility remains 
              with the partner institution. Edunetic is not liable for school-specific grading variations.
            </p>
          </section>

          {/* HIDDEN ADMIN TRIGGER BELOW */}
          <section className="space-y-6">
            <h2 
              onClick={handleSecretTrigger}
              className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3 cursor-pointer select-none transition-opacity active:opacity-50"
            >
              <Terminal className="text-[#00FFFF]" size={24} /> 7.0 System Integrity
            </h2>
            <p>
              Any attempt to reverse engineer the Edunetic Intelligence Layer or bypass our digital curriculum gateways 
              will result in immediate termination of the institutional partnership.
            </p>
          </section>
        </div>
      </div>

      {/* Admin Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-6">
          <div className="w-full max-w-md bg-[#080808] border border-red-600/30 rounded-[2.5rem] p-10 shadow-[0_0_100px_rgba(220,38,38,0.1)] relative overflow-hidden">
            <button onClick={() => setShowLogin(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
            <div className="mb-8 text-center space-y-4">
               <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center mx-auto border border-red-600/20">
                 <Terminal size={32} className="text-red-600" />
               </div>
               <h3 className="text-2xl font-black text-white uppercase tracking-tighter">NEURAL_ADMIN_LOGIN</h3>
               <p className="text-slate-600 text-xs font-mono uppercase tracking-widest">Authorized Personnel Only</p>
            </div>
            <form onSubmit={handleAdminLogin} className="space-y-6">
               <input 
                 type="password" 
                 autoFocus
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 placeholder="Enter Neural Key..." 
                 className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-center text-white font-mono outline-none focus:border-red-600 transition-all placeholder:text-slate-800" 
               />
               <button type="submit" className="w-full py-4 bg-red-600 text-white font-black uppercase tracking-widest text-xs rounded-xl hover:bg-red-700 transition-all shadow-xl shadow-red-600/20">
                 BYPASS ENCRYPTION
               </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TermsOfServicePage;
