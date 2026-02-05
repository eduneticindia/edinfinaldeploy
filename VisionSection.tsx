
import React from 'react';
import { motion } from 'framer-motion';
import { FUTURE_COURSES, TESTIMONIALS } from '../constants';
import { Rocket, Sparkles, Star } from 'lucide-react';

const VisionSection: React.FC = () => {
  const combinedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="vision" className="py-24 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-bold uppercase tracking-widest mb-6">
            <Rocket size={16} /> Our Roadmap
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Future Courses & <span className="text-teal-400">Vision 2030</span></h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Beyond the current modules, we are engineering a curriculum that prepares India for the next 50 years. Our vision is to democratize high-tech education for every village and city.
          </p>
        </motion.div>

        {/* Future Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FUTURE_COURSES.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-[2rem] border-white/5 relative group hover:border-teal-500/30 transition-colors"
            >
              <div className="absolute top-4 right-6 text-teal-500/20 group-hover:text-teal-500/40 transition-colors">
                <Star size={24} />
              </div>
              <h4 className="text-xl font-bold mb-2 group-hover:text-teal-400 transition-colors">{course.title}</h4>
              <p className="text-gray-500 text-sm mb-6">{course.tagline}</p>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-500/60 bg-teal-500/5 px-3 py-1 rounded-full">
                {course.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonial Horizontal Scroller */}
      <div className="relative">
        <div className="flex gap-8 animate-infinite-scroll hover:pause-scroll">
          {combinedTestimonials.map((testimonial, i) => (
            <div
              key={`${testimonial.id}-${i}`}
              className="flex-shrink-0 w-80 md:w-96 glass-panel p-8 rounded-[2.5rem] border-white/10 hover:border-teal-400/50 hover:shadow-[0_0_30px_rgba(20,184,166,0.15)] transition-all group"
            >
              <div className="flex items-center gap-1 text-teal-500 mb-6">
                {[...Array(5)].map((_, star) => (
                  <Star key={star} size={14} fill="currentColor" />
                ))}
                <span className="ml-2 text-xs font-bold text-gray-500 flex items-center gap-1">
                  <Sparkles size={12} /> VERIFIED LEARNER
                </span>
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full border-2 border-teal-500/20 group-hover:border-teal-500 transition-colors" />
                  <div className="absolute -bottom-1 -right-1 bg-teal-600 rounded-full p-1 border-2 border-black">
                    <Star size={8} className="text-white" fill="white" />
                  </div>
                </div>
                <div>
                  <div className="font-bold text-lg group-hover:text-teal-400 transition-colors">{testimonial.name}</div>
                  <div className="text-xs text-teal-500/70 font-medium uppercase tracking-widest">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gradient Overlays for smooth fading */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
      </div>

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 60s linear infinite;
        }
        .hover\\:pause-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default VisionSection;
