
import React from 'react';
import { ShieldCheck, Eye, Lock, Database } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-40 pb-32 min-h-screen relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-[600px] bg-gradient-to-b from-[#00FFFF]/5 to-transparent blur-[120px] -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[2px] bg-[#00FFFF]"></div>
            <div className="text-[#00FFFF] text-xs font-black uppercase tracking-[0.4em]">Legal Framework</div>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter mb-8">
            PRIVACY <span className="text-[#00FFFF]">POLICY</span>
          </h1>
          <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">Effective Date: October 2025 | Revision: v1.0.4</p>
        </div>

        <div className="space-y-16 text-slate-400 font-medium leading-relaxed">
          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <ShieldCheck className="text-[#00FFFF]" size={24} /> 1.0 Data Acquisition
            </h2>
            <p>
              Edunetic India ("we", "us", "our") is committed to protecting the privacy of our students, teachers, and partner institutions. 
              We collect information strictly necessary to provide our curriculum enhancement services, including name, institutional affiliation, 
              and educational progress metrics.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <Eye className="text-[#00FFFF]" size={24} /> 2.0 Transparency & Usage
            </h2>
            <p>
              Your data is utilized solely for optimizing learning paths and providing institutional reports. 
              We do not sell, rent, or trade your personal data to third-party marketing entities. All data processing is 
              aligned with the Digital Personal Data Protection (DPDP) Act of India.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <Lock className="text-[#00FFFF]" size={24} /> 3.0 Encryption Protocol
            </h2>
            <p>
              Institutional data is encrypted using AES-256 standard. Access is restricted via role-based access control (RBAC) 
              to ensure that sensitive student information is only visible to authorized personnel.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <Database className="text-[#00FFFF]" size={24} /> 4.0 Retention Policy
            </h2>
            <p>
              We retain educational data only as long as necessary for the academic cycle or as required by law. 
              Users have the right to request data deletion upon institutional contract termination.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
