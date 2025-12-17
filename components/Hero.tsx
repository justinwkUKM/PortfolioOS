
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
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
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      
      {/* HUD-like corner markers */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-neon-cyan/30 pointer-events-none" />
      <div className="absolute top-10 right-10 w-20 h-20 border-t border-r border-neon-cyan/30 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-b border-l border-neon-cyan/30 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-neon-cyan/30 pointer-events-none" />

      <motion.div
        style={{
          perspective: 1200,
          rotateX: mousePosition.y * 8,
          rotateY: mousePosition.x * -8,
        }}
        className="z-10 text-center select-none"
      >
        <motion.div 
          // Fix: Replace 'tracking' with 'letterSpacing' for framer-motion variants
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.2em' }}
          transition={{ duration: 1.5 }}
          className="mb-8 font-mono text-neon-cyan text-xs uppercase flex items-center justify-center gap-4"
        >
          <div className="w-8 h-[1px] bg-neon-cyan/50" />
          <span>Autonomous Unit Detected</span>
          <div className="w-8 h-[1px] bg-neon-cyan/50" />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-9xl font-display font-bold tracking-tight text-white mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          {PERSONAL_INFO.name.toUpperCase()}
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-xl md:text-2xl font-light text-gray-400 tracking-wide">
            Intelligence <span className="text-white">Architect</span> // System <span className="text-neon-cyan">Visionary</span>
          </p>
          <div className="h-[1px] w-24 bg-neon-purple/50 my-4" />
          <p className="font-mono text-[10px] text-neon-cyan/60 uppercase tracking-[0.3em]">
            {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
          </p>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-neon-cyan flex flex-col items-center gap-4 group cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.5em] opacity-40 group-hover:opacity-100 transition-opacity">Initialize Stream</span>
        <div className="w-[1px] h-12 bg-neon-cyan/20 overflow-hidden relative">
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
