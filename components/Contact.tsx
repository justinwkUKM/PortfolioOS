
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Zap } from 'lucide-react';
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import AIAssistant from './AIAssistant';

const revealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    scale: 1, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const Contact: React.FC = () => {
  return (
    <section id="contact" className="min-h-screen py-32 px-6 md:px-24 w-full relative transition-colors duration-500">
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={revealVariants}
      >
        {/* Left Side: Traditional Connect */}
        <div className="flex flex-col justify-center space-y-12">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-cyan-700 dark:bg-neon-cyan" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">05/</span>UPLINK
              </h2>
            </div>
            <p className="text-slate-600 dark:text-gray-400 font-body text-lg leading-relaxed max-w-md transition-colors duration-500">
              Establishing a secure connection for strategic collaboration. 
              The digital command center is ready for transmission across primary nodes and active deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Social Uplinks */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                href={`https://${PERSONAL_INFO.social.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, backgroundColor: 'rgba(0, 136, 204, 0.05)' }}
                className="flex-1 flex items-center justify-between p-6 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-cyan-700/50 dark:hover:border-neon-cyan/50 transition-all rounded-xl group shadow-sm dark:shadow-none"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-700/10 dark:bg-neon-cyan/10 flex items-center justify-center text-cyan-700 dark:text-neon-cyan transition-all">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <h4 className="text-slate-800 dark:text-white font-bold font-display text-sm">LinkedIn</h4>
                    <p className="text-[9px] font-mono text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">/awesomistan</p>
                  </div>
                </div>
                <ExternalLink size={14} className="text-slate-400 dark:text-gray-600 group-hover:text-cyan-700 dark:group-hover:text-neon-cyan" />
              </motion.a>

              <motion.a 
                href={`https://${PERSONAL_INFO.social.github}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, backgroundColor: 'rgba(112, 0, 255, 0.05)' }}
                className="flex-1 flex items-center justify-between p-6 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-neon-purple/50 transition-all rounded-xl group shadow-sm dark:shadow-none"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-neon-purple/10 flex items-center justify-center text-neon-purple transition-all">
                    <Github size={20} />
                  </div>
                  <div>
                    <h4 className="text-slate-800 dark:text-white font-bold font-display text-sm">GitHub</h4>
                    <p className="text-[9px] font-mono text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">/justinwkUKM</p>
                  </div>
                </div>
                <ExternalLink size={14} className="text-slate-400 dark:text-gray-600 group-hover:text-neon-purple" />
              </motion.a>
            </div>

            {/* Deployed Nodes (Apps) */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/5" />
                <span className="text-[9px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-widest font-bold">Active Deployment Nodes</span>
                <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/5" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PERSONAL_INFO.apps.map((app) => (
                  <motion.a 
                    key={app.name}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, backgroundColor: 'rgba(0, 136, 204, 0.05)' }}
                    className="flex items-center justify-between p-6 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-cyan-700/50 dark:hover:border-neon-cyan/50 transition-all rounded-xl group shadow-sm dark:shadow-none"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-cyan-700/5 dark:bg-neon-cyan/5 flex items-center justify-center text-cyan-700 dark:text-neon-cyan transition-all border border-cyan-700/20 dark:border-neon-cyan/20">
                        <Zap size={18} />
                      </div>
                      <div>
                        <h4 className="text-slate-800 dark:text-white font-bold font-display text-sm">{app.name}</h4>
                        <p className="text-[8px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-tighter font-bold">{app.description}</p>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-slate-400 dark:text-gray-600 group-hover:text-cyan-700 dark:group-hover:text-neon-cyan" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pt-6 border-t border-slate-200 dark:border-white/5">
             <div className="p-4 bg-cyan-700/5 dark:bg-neon-cyan/5 border border-cyan-700/20 dark:border-neon-cyan/20 rounded-lg">
                <p className="text-[10px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-tighter leading-tight font-bold">
                   UPLINK STATUS: STABLE // NODES: ALL SYSTEMS ONLINE
                </p>
             </div>
          </div>
        </div>

        {/* Right Side: AI Assistant Core */}
        <div className="h-full">
          <AIAssistant />
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
