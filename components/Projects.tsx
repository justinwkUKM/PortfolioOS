
import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Folder, X, Code, ExternalLink, Zap } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';
import { Project } from '../types';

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
              <span className="h-[2px] w-8 bg-cyan-700 dark:bg-neon-cyan" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">03/</span>OUTPUT LOG
              </h2>
            </div>
          <p className="text-slate-500 dark:text-gray-400 font-mono text-sm tracking-[0.2em] uppercase opacity-60 font-bold">Select module to decrypt technical specs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-white dark:bg-neon-panel/40 border border-slate-200 dark:border-white/5 hover:border-cyan-700/50 dark:hover:border-neon-cyan/50 p-8 rounded-xl shadow-sm hover:shadow-xl dark:shadow-none dark:hover:shadow-[0_0_30px_rgba(0,240,255,0.05)] transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6 text-neon-purple group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors">
                <Folder size={28} strokeWidth={1.5} />
                <div className="flex flex-col items-end">
                  <div className="text-[10px] font-mono text-slate-400 dark:opacity-30 group-hover:opacity-100 transition-opacity font-bold">0x{idx.toString(16).toUpperCase()}</div>
                  {project.url && <div className="text-[9px] font-mono text-cyan-700 dark:text-neon-cyan mt-1 animate-pulse font-bold">LIVE</div>}
                </div>
              </div>
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-3 group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors">{project.title}</h3>
              <p className="text-slate-500 dark:text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3 font-body">{project.abstract}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.stack.slice(0, 3).map(tech => (
                  <span key={tech} className="text-[9px] font-mono text-slate-400 dark:text-white/50 border border-slate-200 dark:border-white/10 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 3 && (
                  <span className="text-[9px] font-mono text-cyan-700 dark:text-neon-cyan px-2 py-0.5 font-bold">+{project.stack.length - 3}</span>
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
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, filter: 'blur(20px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                exit={{ scale: 0.9, opacity: 0, filter: 'blur(20px)' }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-[#080808] border border-slate-200 dark:border-white/10 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl transition-colors duration-500"
              >
                {/* Header */}
                <div className="flex justify-between items-center p-8 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-1">{selectedProject.title}</h3>
                    <p className="text-[10px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-[0.3em] font-bold">Project Documentation // Verified</p>
                  </div>
                  <div className="flex items-center gap-4">
                    {selectedProject.url && (
                      <a 
                        href={selectedProject.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-cyan-700/10 hover:bg-cyan-700/20 dark:bg-neon-cyan/20 dark:hover:bg-neon-cyan/30 text-cyan-700 dark:text-neon-cyan px-4 py-2 rounded-full border border-cyan-700/40 dark:border-neon-cyan/40 transition-all group/btn shadow-sm"
                      >
                        <Zap size={14} className="group-hover/btn:animate-bounce" />
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Launch Protocol</span>
                      </a>
                    )}
                    <button 
                      onClick={() => setSelectedProject(null)} 
                      className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-all"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                  
                  <div className="space-y-3">
                    <span className="text-neon-purple font-mono text-[10px] uppercase tracking-widest block opacity-70 font-bold">Threat / Challenge</span>
                    <p className="text-slate-600 dark:text-gray-300 leading-relaxed font-body">{selectedProject.details.problem}</p>
                  </div>

                  <div className="pl-6 border-l border-cyan-700/30 dark:border-neon-cyan/30 space-y-3">
                    <span className="text-cyan-700 dark:text-neon-cyan font-mono text-[10px] uppercase tracking-widest block opacity-70 font-bold">Strategic Countermeasure</span>
                    <p className="text-slate-600 dark:text-gray-300 leading-relaxed font-body">{selectedProject.details.solution}</p>
                  </div>

                  <div className="space-y-3">
                    <span className="text-slate-900 dark:text-white font-mono text-[10px] uppercase tracking-widest block opacity-70 font-bold">Mission Success Outcome</span>
                    <p className="text-cyan-700 dark:text-neon-cyan font-medium font-display text-lg">{selectedProject.details.outcome}</p>
                  </div>

                  <div className="pt-8 border-t border-slate-100 dark:border-white/5">
                    <span className="text-slate-400 dark:text-gray-500 font-mono text-[10px] uppercase tracking-widest block mb-4 font-bold">Core Technology Stack</span>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.stack.map(tech => (
                        <span key={tech} className="text-xs font-mono text-slate-600 dark:text-gray-200 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-1.5 rounded-lg uppercase font-bold">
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
