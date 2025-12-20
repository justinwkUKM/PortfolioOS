
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 2;
      const y = (clientY / innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden">
      
      {/* HUD-like corner markers */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 w-8 h-8 md:w-20 md:h-20 border-t border-l border-slate-200 dark:border-neon-cyan/30 pointer-events-none transition-colors duration-500" />
      <div className="absolute top-6 right-6 md:top-10 md:right-10 w-8 h-8 md:w-20 md:h-20 border-t border-r border-slate-200 dark:border-neon-cyan/30 pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 w-8 h-8 md:w-20 md:h-20 border-b border-l border-slate-200 dark:border-neon-cyan/30 pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-8 h-8 md:w-20 md:h-20 border-b border-r border-slate-200 dark:border-neon-cyan/30 pointer-events-none transition-colors duration-500" />

      <motion.div
        style={{
          perspective: 1200,
          rotateX: mousePosition.y * 5,
          rotateY: mousePosition.x * -5,
        }}
        className="z-10 text-center select-none w-full max-w-7xl"
      >
        <motion.div 
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.2em' }}
          transition={{ duration: 1.5 }}
          className="mb-4 md:mb-8 font-mono text-neon-cyan dark:text-neon-cyan text-[8px] sm:text-[10px] md:text-xs uppercase flex items-center justify-center gap-2 md:gap-4 font-bold"
        >
          <div className="w-4 md:w-8 h-[1px] bg-neon-cyan/50" />
          <span className="whitespace-nowrap">Autonomous Unit Detected</span>
          <div className="w-4 md:w-8 h-[1px] bg-neon-cyan/50" />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-bold tracking-tight text-slate-900 dark:text-white mb-6 drop-shadow-sm dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] leading-[0.9] break-words transition-colors duration-500"
        >
          {PERSONAL_INFO.name.toUpperCase()}
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col items-center gap-1 sm:gap-2"
        >
          <p className="text-sm sm:text-lg md:text-2xl font-light text-slate-500 dark:text-gray-400 tracking-wide transition-colors duration-500">
            Intelligence <span className="text-slate-900 dark:text-white">Architect</span> // System <span className="text-neon-cyan font-medium">Visionary</span>
          </p>
          <div className="h-[1px] w-12 md:w-24 bg-neon-purple/30 dark:bg-neon-purple/50 my-3 md:my-4 transition-colors duration-500" />
          <p className="font-mono text-[8px] sm:text-[10px] text-slate-400 dark:text-neon-cyan/60 uppercase tracking-[0.15em] sm:tracking-[0.3em] px-4 text-center max-w-sm sm:max-w-none transition-colors duration-500">
            {PERSONAL_INFO.title}
          </p>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 text-neon-cyan flex flex-col items-center gap-2 md:gap-4 group cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.5em] opacity-40 dark:opacity-40 group-hover:opacity-100 transition-all">Initialize Stream</span>
        <div className="w-[1px] h-6 md:h-12 bg-slate-200 dark:bg-neon-cyan/20 overflow-hidden relative">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/4 bg-neon-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
