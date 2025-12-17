import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Linkedin, ExternalLink, Globe, Mail } from 'lucide-react';
import AIAssistant from './AIAssistant';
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

const Contact: React.FC = () => {
  return (
    <section id="contact" className="min-h-screen py-32 px-6 md:px-24 w-full relative">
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
              <span className="h-[2px] w-8 bg-neon-cyan" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
                <span className="text-gray-500 font-mono text-xl mr-2">05/</span>UPLINK
              </h2>
            </div>
            <p className="text-gray-400 font-body text-lg leading-relaxed max-w-md">
              Establishing a secure connection for strategic collaboration and technical inquiry. 
              The signal is always active.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <motion.a 
              href="https://www.linkedin.com/in/awesomistan/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 10, backgroundColor: 'rgba(0, 240, 255, 0.05)' }}
              className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 hover:border-neon-cyan/50 transition-all rounded-xl group"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
                  <Linkedin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold font-display">LinkedIn Protocol</h4>
                  <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">/in/awesomistan</p>
                </div>
              </div>
              <ExternalLink size={18} className="text-gray-600 group-hover:text-neon-cyan transition-colors" />
            </motion.a>

            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px] p-6 bg-white/[0.02] border border-white/5 rounded-xl">
                 <div className="flex items-center gap-3 text-neon-purple mb-2">
                    <Mail size={16} />
                    <span className="font-mono text-[10px] uppercase tracking-widest">Encrypted Mail</span>
                 </div>
                 <p className="text-sm font-body text-gray-300">waqasobeidy@gmail.com</p>
              </div>
              
              <div className="flex-1 min-w-[200px] p-6 bg-white/[0.02] border border-white/5 rounded-xl">
                 <div className="flex items-center gap-3 text-neon-cyan mb-2">
                    <Globe size={16} />
                    <span className="font-mono text-[10px] uppercase tracking-widest">Digital HQ</span>
                 </div>
                 <p className="text-sm font-body text-gray-300">waqasobeidy.com</p>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5">
             <div className="p-4 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg">
                <p className="text-[11px] font-mono text-neon-cyan uppercase tracking-tighter leading-tight">
                   Status: Operational // Available for Global R&D, Speaking engagements, and Technical Advisory.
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