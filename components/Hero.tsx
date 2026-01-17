
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';
import { SplineScene } from './ui/splite';
import { Spotlight } from './ui/spotlight';
import { Card } from './ui/card';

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
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden bg-transparent">
      
      {/* Background Lighting Elements */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 opacity-30 dark:opacity-20"
        fill="white"
      />

      {/* HUD-like corner markers */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 w-8 h-8 md:w-20 md:h-20 border-t border-l border-slate-200 dark:border-neon-cyan/30 pointer-events-none z-20 transition-colors duration-500" />
      <div className="absolute top-6 right-6 md:top-10 md:right-10 w-8 h-8 md:w-20 md:h-20 border-t border-r border-slate-200 dark:border-neon-cyan/30 pointer-events-none z-20 transition-colors duration-500" />
      <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 w-8 h-8 md:w-20 md:h-20 border-b border-l border-slate-200 dark:border-neon-cyan/30 pointer-events-none z-20 transition-colors duration-500" />
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-8 h-8 md:w-20 md:h-20 border-b border-r border-slate-200 dark:border-neon-cyan/30 pointer-events-none z-20 transition-colors duration-500" />

      {/* Main Content Card - Widened to prevent 3D clipping */}
      <Card className="w-full max-w-[95%] 2xl:max-w-[1800px] h-[650px] md:h-[800px] bg-white/5 dark:bg-black/40 backdrop-blur-sm border-none shadow-none relative overflow-hidden flex flex-col md:block pointer-events-auto">
        
        {/* Right Content: 3D Robot Scene (Absolute on desktop for overlap) */}
        <div className="w-full h-[400px] md:h-full md:w-[70%] md:absolute md:right-0 md:top-0 z-0 overflow-hidden order-2 md:order-none relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="w-full h-full"
          >
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </motion.div>
          
          {/* Enhanced Gradient for Text Contrast - Reduced Opacity for Robot Visibility */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t md:bg-gradient-to-r from-white/80 via-white/20 to-transparent dark:from-black/80 dark:via-black/20 dark:to-transparent md:w-full" />

          {/* Chest Logo Overlay - Positioned to approximate chest location */}
          <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-[60%] w-12 h-12 md:w-16 md:h-16 z-10 pointer-events-none mix-blend-screen opacity-90">
             <img 
               src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" 
               alt="System Core Logo" 
               className="w-full h-full object-contain animate-pulse-slow drop-shadow-[0_0_20px_rgba(0,240,255,0.6)]" 
             />
             {/* Note: Replace src with your attached logo path, e.g., '/logo.png' */}
          </div>
        </div>

        {/* Left Content: Identity (65% width on desktop, overlaying) */}
        <div className="w-full md:w-[65%] h-full p-8 md:p-16 relative z-10 flex flex-col justify-center text-center md:text-left pointer-events-none order-1 md:order-none">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-auto"
          >
            <div className="mb-4 md:mb-8 font-mono text-cyan-700 dark:text-neon-cyan text-[8px] sm:text-[10px] md:text-xs uppercase flex items-center justify-center md:justify-start gap-2 md:gap-4 font-bold tracking-[0.2em]">
              <div className="w-4 md:w-8 h-[1px] bg-cyan-700/50 dark:bg-neon-cyan/50" />
              <span className="whitespace-nowrap">Autonomous Unit Detected</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-[0.9] transition-colors duration-500 drop-shadow-sm dark:drop-shadow-none">
              {PERSONAL_INFO.name.toUpperCase()}
            </h1>

            <div className="flex flex-col items-center md:items-start gap-1 sm:gap-2">
              <p className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-light text-slate-600 dark:text-gray-300 tracking-wide transition-colors duration-500">
                Intelligence <span className="text-slate-900 dark:text-white font-medium">Architect</span> // System <span className="text-cyan-700 dark:text-neon-cyan font-medium">Visionary</span>
              </p>
              <div className="h-[1px] w-12 md:w-24 bg-neon-purple/30 dark:bg-neon-purple/50 my-3 md:my-4 transition-colors duration-500" />
              <p className="font-mono text-[8px] sm:text-[10px] md:text-xs text-slate-500 dark:text-neon-cyan/80 uppercase tracking-[0.15em] sm:tracking-[0.3em] transition-colors duration-500">
                {PERSONAL_INFO.title}
              </p>
            </div>
          </motion.div>
        </div>

      </Card>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 text-cyan-700 dark:text-neon-cyan flex flex-col items-center gap-2 md:gap-4 group cursor-pointer pointer-events-auto z-30"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.5em] opacity-40 group-hover:opacity-100 transition-all">Initialize Stream</span>
        <div className="w-[1px] h-6 md:h-12 bg-slate-200 dark:bg-neon-cyan/20 overflow-hidden relative">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/4 bg-cyan-700 dark:bg-neon-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
