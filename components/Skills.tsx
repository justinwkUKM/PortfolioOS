
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from 'recharts';
import { SKILLS_DATA } from '../constants';

const radarData = [
  { subject: 'Gen-AI', A: 95 },
  { subject: 'Strategy', A: 85 },
  { subject: 'Cloud', A: 90 },
  { subject: 'Python', A: 95 },
  { subject: 'Leadership', A: 90 },
  { subject: 'Quantum', A: 60 },
];

const revealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    scale: 1, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="min-h-screen py-24 md:py-32 px-6 md:px-24 w-full">
      <motion.div 
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={revealVariants}
      >
        <div className="mb-12 md:mb-20">
           <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-neon-purple" />
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">02/</span>MODULES
              </h2>
            </div>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl font-body leading-relaxed text-sm md:text-base transition-colors duration-500">
            Standardized technical aptitude across multidimensional domains. 
            Optimized for large-scale enterprise innovation and technical R&D.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Chart Container */}
          <div className="h-[300px] sm:h-[400px] lg:h-[450px] w-full relative bg-slate-50 dark:bg-white/[0.01] border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden flex items-center justify-center transition-colors duration-500 shadow-sm dark:shadow-none">
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(0,0,0,0.1)" className="dark:stroke-white/10" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: 'currentColor', fontSize: 9, fontFamily: 'JetBrains Mono', fontWeight: 'bold' }}
                  className="text-slate-400 dark:text-gray-500"
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="currentColor"
                  strokeWidth={2}
                  fill="currentColor"
                  fillOpacity={0.1}
                  className="text-cyan-700 dark:text-neon-cyan"
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Detailed Lists */}
          <div className="space-y-8 md:space-y-12">
            {SKILLS_DATA.map((cat, idx) => (
              <div key={cat.category}>
                <h3 className="text-[10px] md:text-xs font-mono text-neon-purple mb-4 md:mb-6 uppercase tracking-[0.4em] flex items-center gap-3 font-bold">
                  <span className="w-1.5 h-1.5 bg-neon-purple" />
                  {cat.category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {cat.skills.map((skill) => (
                    <motion.div 
                      key={skill.name} 
                      className="flex flex-col gap-2 group cursor-default"
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex justify-between items-center text-[10px] md:text-[11px] font-mono font-bold">
                        <span className="text-slate-600 dark:text-gray-300 group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors uppercase tracking-widest">{skill.name}</span>
                        <span className="text-cyan-700 dark:text-neon-cyan opacity-80 dark:opacity-50">{skill.level}%</span>
                      </div>
                      <div className="h-[2px] w-full bg-slate-200 dark:bg-white/10 relative overflow-hidden rounded-full">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-cyan-700 dark:bg-neon-cyan"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
