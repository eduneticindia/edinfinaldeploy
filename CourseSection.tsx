
import React from 'react';
import { motion } from 'framer-motion';
import { Course } from '../types';
import { PlayCircle, ShieldCheck, ShoppingCart } from 'lucide-react';

interface CourseSectionProps {
  title: string;
  subtitle: string;
  courses: Course[];
  isPaid?: boolean;
  onEnroll: (course: Course) => void;
}

const CourseSection: React.FC<CourseSectionProps> = ({ title, subtitle, courses, isPaid, onEnroll }) => {
  return (
    <section className="py-24 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4 font-heading"
          >
            {title}
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => onEnroll(course)}
            >
              <div className={`relative overflow-hidden rounded-2xl glass-panel h-full flex flex-col ${isPaid ? 'border-teal-500/30' : 'border-white/10'}`}>
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    {isPaid ? (
                      <span className="bg-teal-500 text-black text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <ShieldCheck size={12} /> PREMIUM
                      </span>
                    ) : (
                      <span className="bg-white/20 text-white backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full">FREE</span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-teal-400 text-xs font-bold mb-2 tracking-widest uppercase">{course.category}</span>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-teal-400 transition-colors line-clamp-2">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">by {course.instructor}</p>
                  
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5 gap-2">
                    {isPaid ? (
                      <>
                        <span className="font-bold text-lg text-white">₹{course.price}</span>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onEnroll(course);
                          }}
                          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-all shadow-lg active:scale-95"
                        >
                          <ShoppingCart size={14} />
                          BUY NOW
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="font-bold text-lg">Get Access</span>
                        <motion.div className="text-teal-400 group-hover:translate-x-1 transition-transform">
                          <PlayCircle />
                        </motion.div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseSection;
