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

// Fix: Explicitly type variants as Variants to resolve Transition 'ease' property string assignment error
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
    <section id="skills" className="min-h-screen py-32 px-6 md:px-24 w-full">
      <motion.div 
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={revealVariants}
      >
        <div className="mb-20">
           <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-neon-purple" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
                <span className="text-gray-500 font-mono text-xl mr-2">02/</span>MODULES
              </h2>
            </div>
          <p className="text-gray-400 max-w-2xl font-body leading-relaxed">
            Standardized technical aptitude across multidimensional domains. 
            Optimized for large-scale enterprise innovation and technical R&D.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Chart */}
          <div className="h-[450px] w-full relative bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            
            <ResponsiveContainer width="90%" height="90%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10, fontFamily: 'JetBrains Mono', letterSpacing: '0.1em' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="#00F0FF"
                  strokeWidth={1}
                  fill="#00F0FF"
                  fillOpacity={0.05}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Detailed Lists */}
          <div className="space-y-12">
            {SKILLS_DATA.map((cat, idx) => (
              <div key={cat.category}>
                <h3 className="text-xs font-mono text-neon-purple mb-6 uppercase tracking-[0.4em] flex items-center gap-3">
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
                      <div className="flex justify-between items-center text-[11px] font-mono">
                        <span className="text-gray-300 group-hover:text-neon-cyan transition-colors uppercase tracking-widest">{skill.name}</span>
                        <span className="text-neon-cyan opacity-50">{skill.level}%</span>
                      </div>
                      <div className="h-[1px] w-full bg-white/10 relative">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-neon-cyan"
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