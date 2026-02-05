
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building, CheckCircle } from 'lucide-react';

const SchoolPartnerForm: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setIsSubmitted(true), 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative glass-panel w-full max-w-3xl max-h-[90vh] overflow-y-auto p-10 rounded-[2.5rem] border-teal-500/20"
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white">
            <X size={28} />
          </button>

          {!isSubmitted ? (
            <>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-400">
                  <Building size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">Partner in Our Expansion</h3>
                  <p className="text-gray-400">Join the movement to revolutionize education.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">School Name</label>
                    <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Institution Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Contact Person</label>
                    <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Full Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="official@school.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Phone Number</label>
                    <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="+91 XXXX XXXX" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-2">City</label>
                      <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="City" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-2">State</label>
                      <input required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="State" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Board Affiliation</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500 appearance-none">
                      <option className="bg-black">CBSE</option>
                      <option className="bg-black">ICSE</option>
                      <option className="bg-black">State Board</option>
                      <option className="bg-black">IB / Others</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Land Availability (sq ft)</label>
                    <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Area available" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Student Strength</label>
                    <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Current student count" />
                  </div>
                </div>

                <div className="md:col-span-2 mt-4">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Additional Notes / Infrastructure Details</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-teal-500" placeholder="Tell us more about your existing facilities..." />
                </div>

                <div className="md:col-span-2 mt-6">
                  <button className="w-full bg-teal-600 hover:bg-teal-500 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl hover:-translate-y-1">
                    Submit Partnership Request
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-12">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(20,184,166,0.5)]"
              >
                <CheckCircle size={48} className="text-black" />
              </motion.div>
              <h3 className="text-4xl font-bold mb-4">Request Sent!</h3>
              <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
                Thank you for showing interest in partnering with Edunetic India. Our expansion team will contact you shortly.
              </p>
              <button onClick={onClose} className="bg-white text-black font-bold px-10 py-4 rounded-xl">
                Return to Site
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SchoolPartnerForm;
