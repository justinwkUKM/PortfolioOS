
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Terminal, MapPin, Award, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const revealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    scale: 1, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const About: React.FC = () => {
  return (
    <section id="about" className="min-h-screen py-32 px-6 md:px-24 flex items-center relative z-10 w-full overflow-hidden bg-transparent">
      <motion.div 
        className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={revealVariants}
      >
        {/* Left: Text Content */}
        <div className="space-y-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-cyan-700 dark:bg-neon-cyan" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">01/</span>PROTOCOL
              </h2>
            </div>
            
            <div className="font-mono text-[10px] text-neon-purple dark:text-neon-purple uppercase tracking-[0.3em] mb-6 flex items-center gap-2 font-bold">
              <ShieldCheck size={12} className="animate-pulse" />
              <span>Identity Hash Verified: SHA-256 Valid</span>
            </div>

            <p className="text-slate-600 dark:text-gray-400 text-lg leading-relaxed mb-8 font-body max-w-xl transition-colors duration-500">
              {PERSONAL_INFO.summary}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="group p-6 border border-slate-200 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-md hover:bg-white dark:hover:bg-white/[0.04] transition-all relative overflow-hidden cursor-crosshair shadow-sm dark:shadow-none rounded-xl"
              >
                <div className="absolute top-0 left-0 w-[1px] h-0 group-hover:h-full bg-cyan-700 dark:bg-neon-cyan transition-all duration-500" />
                <div className="flex items-center gap-3 text-cyan-700 dark:text-neon-cyan mb-4">
                  <Award size={18} />
                  <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Academic Record</span>
                </div>
                <p className="text-sm text-slate-800 dark:text-gray-200 font-medium">{PERSONAL_INFO.subtitle}</p>
                <p className="text-[10px] font-mono text-slate-400 dark:text-gray-500 mt-2 uppercase">National University of Malaysia (UKM)</p>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="group p-6 border border-slate-200 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-md hover:bg-white dark:hover:bg-white/[0.04] transition-all relative overflow-hidden cursor-crosshair shadow-sm dark:shadow-none rounded-xl"
              >
                <div className="absolute top-0 left-0 w-[1px] h-0 group-hover:h-full bg-cyan-700 dark:bg-neon-cyan transition-all duration-500" />
                <div className="flex items-center gap-3 text-cyan-700 dark:text-neon-cyan mb-4">
                  <MapPin size={18} />
                  <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Node Location</span>
                </div>
                <p className="text-sm text-slate-800 dark:text-gray-200 font-medium">{PERSONAL_INFO.location}</p>
                <p className="text-[10px] font-mono text-slate-400 dark:text-gray-500 mt-2 uppercase">Global Connectivity</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right: Abstract Graphic */}
        <div className="relative h-[550px] w-full border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-lg shadow-xl dark:shadow-[0_0_40px_rgba(0,0,0,0.5)] flex flex-col group overflow-hidden transition-all duration-500 rounded-2xl">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid-pattern dark:opacity-[0.03]" />
          
          <div className="h-10 bg-slate-100/30 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 transition-colors duration-500">
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20" />
              <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20" />
              <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20" />
            </div>
            <span className="font-mono text-[9px] text-slate-400 dark:text-gray-500 uppercase tracking-widest">W_OBEIDY_SYS_INIT.LOG</span>
          </div>
          
          <div className="p-8 font-mono text-[11px] space-y-3 text-cyan-700 dark:text-neon-cyan/80 overflow-y-auto custom-scrollbar transition-colors duration-500">
            <p className="text-slate-400 dark:text-white opacity-50"># Establishing secure link...</p>
            <p><span className="text-neon-purple">[SECURE]</span> RSA-4096 Key Exchange Successful</p>
            <p><span className="text-cyan-700 dark:text-neon-cyan">[LOAD]</span> Artificial Intelligence Framework ... 100%</p>
            <p><span className="text-cyan-700 dark:text-neon-cyan">[LOAD]</span> Quantum Logic Processing ... 100%</p>
            <p><span className="text-cyan-700 dark:text-neon-cyan">[LOAD]</span> HCI Behavioral Models ... 100%</p>
            <p className="text-slate-400 dark:text-white opacity-50 mt-4"># Mounting project volumes...</p>
            <p className="pl-4 text-slate-400 dark:text-gray-400">/mnt/projects/route_optimization</p>
            <p className="pl-4 text-slate-400 dark:text-gray-400">/mnt/projects/fraud_detection_ml</p>
            <p className="pl-4 text-slate-400 dark:text-gray-400">/mnt/projects/ar_heritage_hci</p>
            <br />
            <div className="p-4 border border-cyan-700/20 dark:border-neon-cyan/20 bg-cyan-700/[0.02] dark:bg-neon-cyan/[0.02]">
              <p className="text-slate-800 dark:text-white uppercase mb-2 font-bold">Core Philosophy:</p>
              <p className="text-cyan-700 dark:text-neon-cyan italic leading-relaxed font-medium">
                "Technical innovation is only as powerful as the impact it delivers to the human experience."
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-700 dark:bg-neon-cyan animate-pulse" />
              <span className="animate-pulse text-slate-400 dark:text-gray-400">Awaiting Signal...</span>
            </div>
          </div>
          <div className="absolute inset-0 bg-cyan-700/5 dark:bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </div>
      </motion.div>
    </section>
  );
};

export default About;
