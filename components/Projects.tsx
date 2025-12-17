import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Folder, X, Code } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';
import { Project } from '../types';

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

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="min-h-screen py-24 px-6 md:px-24 w-full">
      <motion.div 
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={revealVariants}
      >
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-neon-cyan" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
                <span className="text-gray-500 font-mono text-xl mr-2">03/</span>OUTPUT LOG
              </h2>
            </div>
          <p className="text-gray-400 font-mono text-sm tracking-[0.2em] uppercase opacity-60">Select module to decrypt technical specs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-neon-panel/40 border border-white/5 hover:border-neon-cyan/50 p-8 rounded-xl backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.05)] flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6 text-neon-purple group-hover:text-neon-cyan transition-colors">
                <Folder size={28} strokeWidth={1.5} />
                <div className="text-[10px] font-mono opacity-30 group-hover:opacity-100 transition-opacity">0x{idx.toString(16).toUpperCase()}</div>
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-neon-cyan transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3 font-body">{project.abstract}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.stack.slice(0, 3).map(tech => (
                  <span key={tech} className="text-[9px] font-mono text-white/50 border border-white/10 px-2 py-0.5 rounded uppercase tracking-wider">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 3 && (
                  <span className="text-[9px] font-mono text-neon-cyan px-2 py-0.5">+{project.stack.length - 3}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, filter: 'blur(20px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                exit={{ scale: 0.9, opacity: 0, filter: 'blur(20px)' }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#080808] border border-white/10 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Header */}
                <div className="flex justify-between items-center p-8 border-b border-white/5 bg-white/[0.02]">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white mb-1">{selectedProject.title}</h3>
                    <p className="text-[10px] font-mono text-neon-cyan uppercase tracking-[0.3em]">Project Documentation // Verified</p>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(null)} 
                    className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                  
                  <div className="space-y-3">
                    <span className="text-neon-purple font-mono text-[10px] uppercase tracking-widest block opacity-70">Threat / Challenge</span>
                    <p className="text-gray-300 leading-relaxed font-body">{selectedProject.details.problem}</p>
                  </div>

                  <div className="pl-6 border-l border-neon-cyan/30 space-y-3">
                    <span className="text-neon-cyan font-mono text-[10px] uppercase tracking-widest block opacity-70">Strategic Countermeasure</span>
                    <p className="text-gray-300 leading-relaxed font-body">{selectedProject.details.solution}</p>
                  </div>

                  <div className="space-y-3">
                    <span className="text-white font-mono text-[10px] uppercase tracking-widest block opacity-70">Mission Success Outcome</span>
                    <p className="text-neon-cyan font-medium font-display text-lg">{selectedProject.details.outcome}</p>
                  </div>

                  <div className="pt-8 border-t border-white/5">
                    <span className="text-gray-500 font-mono text-[10px] uppercase tracking-widest block mb-4">Core Technology Stack</span>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.stack.map(tech => (
                        <span key={tech} className="text-xs font-mono text-gray-200 bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg uppercase">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;