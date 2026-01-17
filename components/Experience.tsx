
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Briefcase, Calendar, Terminal } from 'lucide-react';
import { EXPERIENCE_DATA } from '../constants';

const revealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    scale: 1, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const Experience: React.FC = () => {
  return (
    <section id="experience" className="min-h-screen py-32 px-6 md:px-24 w-full">
      <motion.div 
        className="max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={revealVariants}
      >
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-neon-purple" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">04/</span>LOGS
              </h2>
            </div>
          <p className="text-slate-500 dark:text-gray-400 font-mono text-sm tracking-[0.2em] uppercase opacity-60 font-bold">Chronological history of operational impact.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 w-[1px] h-full bg-gradient-to-b from-cyan-700 dark:from-neon-cyan via-neon-purple to-transparent opacity-20 transform md:-translate-x-1/2" />

          <div className="space-y-24">
            {EXPERIENCE_DATA.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div 
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row gap-8 ${isLeft ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-[-5px] md:left-1/2 top-0 w-3 h-3 bg-white dark:bg-black border-2 border-cyan-700 dark:border-neon-cyan rounded-full z-10 md:-translate-x-1.5 shadow-md dark:shadow-[0_0_15px_rgba(0,240,255,0.4)]" />

                  {/* Spacer */}
                  <div className="hidden md:block w-1/2" />

                  {/* Content Card */}
                  <motion.div 
                    className="w-full md:w-1/2 pl-6 md:pl-0"
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className={`p-8 rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-cyan-700/20 dark:hover:border-neon-cyan/20 shadow-sm hover:shadow-md dark:shadow-none transition-all duration-500 ${isLeft ? 'md:mr-10' : 'md:ml-10'}`}>
                      <div className="flex flex-col gap-2 mb-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{exp.role}</h3>
                          <Terminal size={14} className="text-cyan-700 dark:text-neon-cyan opacity-40 dark:opacity-20" />
                        </div>
                        <div className="flex flex-wrap gap-4 mt-1">
                          <div className="flex items-center gap-2 text-cyan-700 dark:text-neon-cyan font-mono text-[11px] uppercase tracking-widest font-bold">
                            <Briefcase size={12} />
                            <span>{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-400 dark:text-gray-500 font-mono text-[11px] uppercase tracking-widest font-bold">
                            <Calendar size={12} />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-4">
                        {exp.description.map((point, i) => (
                          <li key={i} className="flex items-start gap-4 text-slate-600 dark:text-gray-400 text-sm leading-relaxed font-body">
                            <span className="mt-2 w-1 h-1 bg-neon-purple rounded-full shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
