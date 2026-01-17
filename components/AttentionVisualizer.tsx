
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, Binary, Layers, 
  Target, Activity, Zap, Box, Star, 
  MousePointer2, Eye, Cpu, 
  RefreshCw, Layers2, Sparkles,
  ShieldCheck, Infinity as InfinityIcon
} from 'lucide-react';

const STEPS = [
  {
    title: "Tokens",
    subtitle: "Breaking text into pieces",
    content: "Transformers don't read words like humans. They break text into tokens (chunks of text). It's like turning a sentence into a set of Lego bricks.",
    visualType: "tokens",
  },
  {
    title: "Embeddings",
    subtitle: "Turning words into meaning-vectors",
    content: "Each token is converted into a vector—a point in meaning space. Words with similar meanings drift closer together like stars in a galaxy of meaning.",
    visualType: "embeddings",
  },
  {
    title: "Positional Encoding",
    subtitle: "Knowing word order",
    content: "Transformers read everything at once. Positional encoding adds a subtle 'rhythm signal' to each word so the model knows where it sits in time.",
    visualType: "position",
  },
  {
    title: "Self-Attention",
    subtitle: "What should I focus on?",
    content: "The heart of the system. Each word looks at all others and asks: 'Which ones help me understand myself?' It's like spotlights in a dark room.",
    visualType: "attention",
  },
  {
    title: "Attention Weights",
    subtitle: "Mapping Relationships",
    content: "Not all connections matter equally. Attention assigns volume knobs to relationships—strong relevance is bright, weak is dim.",
    visualType: "weights",
  },
  {
    title: "Multi-Head Attention",
    subtitle: "Looking from different angles",
    content: "The model uses many 'heads' in parallel. Each head wears a different pair of glasses to look for grammar, meaning, or long-range links.",
    visualType: "multihead",
  },
  {
    title: "Feed Forward Network",
    subtitle: "Thinking individually",
    content: "After sharing information via attention, each token passes through a private processing tunnel to refine its individual meaning.",
    visualType: "ffn",
  },
  {
    title: "Residual Connections",
    subtitle: "Don't forget what you knew",
    content: "The model keeps a 'memory lane' copy of the original input. It merges old and new data to ensure no context is lost during processing.",
    visualType: "residual",
  },
  {
    title: "Layer Stacking",
    subtitle: "Thinking multiple times",
    content: "Tokens rise through stacked floors of understanding. Each floor (layer) adds another level of insight into the context.",
    visualType: "stacking",
  },
  {
    title: "Output",
    subtitle: "Predict the next word",
    content: "At the end, the most coherent path forward is chosen. The transformer predicts the single most likely next token to complete the sequence.",
    visualType: "output",
  }
];

const TEXT_ARRAY = ["I", "love", "quantum", "computing"];
const ATTENTION_WORDS = ["The", "animal", "it", "was", "tired"];

const AttentionVisualizer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isAutoProbing, setIsAutoProbing] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isVisible) {
      interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % STEPS.length);
      }, 8000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isVisible]);

  useEffect(() => {
    let probeInterval: ReturnType<typeof setInterval> | null = null;
    if (isVisible && isAutoProbing && (currentStep === 3 || currentStep === 4)) {
      probeInterval = setInterval(() => {
        setHoveredIdx((prev) => (prev === null ? 0 : (prev + 1) % ATTENTION_WORDS.length));
      }, 2000);
    }
    return () => { if (probeInterval) clearInterval(probeInterval); };
  }, [isVisible, isAutoProbing, currentStep]);

  const nextStep = () => setCurrentStep((prev) => (prev + 1) % STEPS.length);
  const prevStep = () => setCurrentStep((prev) => (prev - 1 + STEPS.length) % STEPS.length);

  const renderVisual = () => {
    const type = STEPS[currentStep].visualType;
    switch (type) {
      case "tokens":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-8 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-slate-400 dark:text-gray-500 font-mono text-sm sm:text-lg italic mb-2 text-center">
              "I love quantum computing"
            </motion.div>
            <div className="flex flex-wrap justify-center gap-4 relative">
              {TEXT_ARRAY.map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                  className="px-6 py-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-neon-cyan/40 rounded-sm font-mono text-xl sm:text-3xl shadow-sm dark:shadow-[4px_4px_0px_rgba(0,240,255,0.2)] flex flex-col items-center group cursor-default hover:bg-cyan-700/10 dark:hover:bg-neon-cyan/10 transition-colors"
                >
                  <span className="text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors">{t}</span>
                  <div className="text-[10px] text-slate-400 dark:text-gray-500 uppercase mt-2 opacity-60 font-bold">token_{i}</div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "embeddings":
        return (
          <div className="relative h-full w-full flex items-center justify-center overflow-hidden p-8">
            <div className="grid grid-cols-2 gap-12 sm:gap-24 relative z-10">
              {[
                { name: "King", color: "text-cyan-700 dark:text-neon-cyan", delay: 0 },
                { name: "Queen", color: "text-cyan-700 dark:text-neon-cyan", delay: 0.2 },
                { name: "Man", color: "text-slate-400 dark:text-gray-500", delay: 0.4 },
                { name: "Woman", color: "text-slate-400 dark:text-gray-500", delay: 0.6 }
              ].map((item, i) => (
                <motion.div
                  key={item.name}
                  animate={{ opacity: 1, scale: 1, x: [0, 5, 0], y: [0, -5, 0] }}
                  transition={{ delay: item.delay, duration: 4, repeat: Infinity, repeatType: "reverse" }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className={`w-3 h-3 rounded-full bg-current ${item.color} shadow-md dark:shadow-[0_0_20px_currentColor]`} />
                  <span className={`text-sm sm:text-lg font-display font-bold uppercase tracking-widest ${item.color}`}>{item.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "position":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-16 p-4">
             <div className="flex flex-wrap justify-center gap-6">
                {TEXT_ARRAY.map((t, i) => (
                  <motion.div 
                    key={i}
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                    className="w-20 h-20 sm:w-28 sm:h-28 bg-white/30 dark:bg-white/[0.02] backdrop-blur-md border border-slate-200 dark:border-white/10 flex flex-col items-center justify-center rounded-2xl relative group shadow-sm dark:shadow-none transition-colors duration-500"
                  >
                    <span className="text-slate-900 dark:text-white font-mono text-lg sm:text-2xl font-bold group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors">{t}</span>
                    <div className="absolute -bottom-10 flex flex-col items-center">
                      <span className="text-xs text-cyan-700 dark:text-neon-cyan font-bold font-mono">POS_{i}</span>
                    </div>
                  </motion.div>
                ))}
             </div>
          </div>
        );

      case "attention":
      case "weights":
        return (
          <div className="relative h-full flex flex-col justify-center gap-16 px-8 py-12" onMouseEnter={() => setIsAutoProbing(false)} onMouseLeave={() => setIsAutoProbing(true)}>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 relative z-20">
              {ATTENTION_WORDS.map((token, idx) => (
                <div key={idx} className="relative">
                  <motion.div
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    animate={{
                      scale: hoveredIdx === idx ? 1.1 : 1,
                      backgroundColor: hoveredIdx === idx ? (isDark ? 'rgba(0, 240, 255, 0.2)' : 'rgba(0, 136, 204, 0.1)') : 'rgba(255, 255, 255, 0.05)',
                      borderColor: hoveredIdx === idx ? (isDark ? '#00F0FF' : '#0077aa') : 'rgba(255, 255, 255, 0.1)',
                      color: hoveredIdx === idx ? (isDark ? '#00F0FF' : '#0077aa') : 'currentColor',
                    }}
                    className="cursor-crosshair px-4 py-3 sm:px-6 sm:py-4 rounded-xl border backdrop-blur-sm text-slate-400 dark:text-gray-500 font-mono text-sm sm:text-xl transition-all duration-300 font-bold"
                  >
                    {token}
                  </motion.div>
                </div>
              ))}
            </div>
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full opacity-40">
                {hoveredIdx !== null && ATTENTION_WORDS.map((_, i) => (
                  <line key={i} x1={`${20 + hoveredIdx * 15}%`} y1="40%" x2={`${20 + i * 15}%`} y2="60%" stroke={isDark ? "#00F0FF" : "#0077aa"} strokeWidth="2" />
                ))}
              </svg>
            </div>
          </div>
        );

      case "multihead":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-8 p-8">
            <div className="relative w-full max-w-sm aspect-video flex items-center justify-center">
               {[
                 { color: "#0077aa", darkColor: "#00F0FF", x: -30, y: -20, label: "SYNTAX", delay: 0 },
                 { color: "#7000FF", darkColor: "#7000FF", x: 0, y: 0, label: "SEMANTIC", delay: 0.5 },
                 { color: "#009944", darkColor: "#00FF70", x: 30, y: 20, label: "ENTITY", delay: 1 }
               ].map((head, i) => (
                 <motion.div
                  key={i}
                  animate={{ x: head.x, y: head.y, opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 5, delay: head.delay, repeat: Infinity }}
                  className="absolute inset-0 border-2 rounded-[2rem] flex flex-col items-center justify-end pb-8 shadow-sm transition-colors duration-500 backdrop-blur-sm"
                  style={{ borderColor: isDark ? head.darkColor : head.color, backgroundColor: `${isDark ? head.darkColor : head.color}10` }}
                 >
                   <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em]" style={{ color: isDark ? head.darkColor : head.color }}>HEAD_0{i+1}</span>
                 </motion.div>
               ))}
            </div>
          </div>
        );

      case "ffn":
        return (
          <div className="flex items-center justify-center h-full w-full px-12 sm:px-32">
             <div className="relative w-full flex items-center justify-between gap-8">
                <div className="w-16 h-16 sm:w-24 sm:h-24 bg-white/10 dark:bg-white/[0.02] backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center relative font-bold text-slate-400 dark:text-gray-600 text-[10px] font-mono">INPUT</div>
                <div className="flex-1 relative h-[1px] bg-slate-200 dark:bg-white/10">
                   <div className="absolute inset-0 flex items-center justify-center">
                      <Cpu size={32} className="text-neon-purple animate-pulse" />
                   </div>
                </div>
                <div className="w-16 h-16 sm:w-24 sm:h-24 bg-cyan-700/10 dark:bg-neon-cyan/10 border border-cyan-700/40 dark:border-neon-cyan/40 rounded-2xl flex items-center justify-center text-cyan-700 dark:text-neon-cyan font-mono text-[10px] font-bold tracking-widest uppercase backdrop-blur-sm">Result</div>
             </div>
          </div>
        );

      case "residual":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-8 p-8">
            <div className="relative w-full max-w-md aspect-video border border-dashed border-slate-200 dark:border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md">
               <Layers size={32} className="text-neon-purple opacity-40" />
               <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-cyan-700/5 dark:bg-neon-cyan/5 rounded-3xl" />
            </div>
          </div>
        );

      case "stacking":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-4 p-8 relative">
             {[3, 2, 1].map((layer) => (
               <div key={layer} className="w-full max-w-sm h-12 bg-white/20 dark:bg-white/[0.01] backdrop-blur-sm border border-slate-200 dark:border-white/5 rounded-xl flex items-center justify-between px-8 shadow-sm dark:shadow-none transition-colors duration-500">
                 <span className="text-[10px] font-mono text-slate-400 dark:text-gray-700 font-bold uppercase tracking-widest">LAYER_0{layer}</span>
                 <Layers2 size={14} className="text-slate-200 dark:text-gray-700" />
               </div>
             ))}
             <motion.div animate={{ y: [0, -150], opacity: [0, 1, 0] }} transition={{ duration: 4, repeat: Infinity }} className={`absolute bottom-10 w-4 h-4 rounded-full z-20 ${isDark ? 'bg-neon-cyan shadow-[0_0_20px_#00F0FF]' : 'bg-cyan-700 shadow-[0_0_20px_#0088CC]'}`} />
          </div>
        );

      case "output":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-16 px-8">
             <div className="flex flex-wrap justify-center items-center gap-4 bg-white/20 dark:bg-white/[0.02] backdrop-blur-md border border-slate-200 dark:border-white/10 px-10 py-6 rounded-3xl transition-colors duration-500">
                {TEXT_ARRAY.slice(0, 3).map(t => <span key={t} className="text-slate-400 dark:text-gray-600 font-mono text-xl sm:text-2xl font-bold">{t}</span>)}
                <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-1.5 h-8 bg-cyan-700 dark:bg-neon-cyan" />
             </div>
             <div className="w-full max-w-sm px-6 py-4 rounded-2xl bg-cyan-700/10 dark:bg-neon-cyan/10 border border-cyan-700/30 dark:border-neon-cyan/30 text-cyan-700 dark:text-neon-cyan font-mono text-center font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
                Result: Computing (98.2%)
             </div>
          </div>
        );
      default: return null;
    }
  };

  const isDark = document.documentElement.classList.contains('dark');

  return (
    <section id="attention" ref={sectionRef} className="min-h-screen py-24 sm:py-32 px-6 sm:px-12 md:px-24 w-full relative overflow-hidden bg-transparent transition-colors duration-500">
      <motion.div className="max-w-7xl mx-auto relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <div className="mb-16 sm:mb-24 text-center">
           <div className="inline-flex items-center gap-3 px-6 py-2 bg-cyan-700/5 dark:bg-neon-cyan/5 border border-cyan-700/20 dark:border-neon-cyan/20 rounded-full mb-8 backdrop-blur-sm">
              <InfinityIcon size={14} className="text-cyan-700 dark:text-neon-cyan animate-spin-slow" />
              <span className="text-[9px] sm:text-[11px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-[0.5em] font-bold">Neural Attention Architecture</span>
           </div>
           <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold text-slate-900 dark:text-white mb-8 tracking-tighter transition-colors duration-500">
              Inside the <span className="text-cyan-700 dark:text-neon-cyan">Transformer</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-20 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-10 order-2 lg:order-1">
            <div className="space-y-8 min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div key={currentStep} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-4">
                  <div className="flex items-center gap-3">
                     <div className="px-3 py-1 bg-neon-purple/10 border border-neon-purple/30 rounded text-[10px] font-mono text-neon-purple font-bold">STEP_0{currentStep + 1}</div>
                     <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/5" />
                  </div>
                  <h3 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">{STEPS[currentStep].title}</h3>
                  <h4 className="text-base sm:text-lg font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-[0.2em] font-bold">{STEPS[currentStep].subtitle}</h4>
                  <p className="text-slate-600 dark:text-gray-400 text-base sm:text-xl leading-relaxed font-body pt-4 transition-colors duration-500">
                    {STEPS[currentStep].content}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                 <button onClick={prevStep} className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm backdrop-blur-md bg-white/10">
                   <ChevronLeft size={24} />
                 </button>
                 <div className="flex-1 flex gap-2 h-1.5">
                   {STEPS.map((_, i) => (
                     <button key={i} onClick={() => setCurrentStep(i)} className={`flex-1 rounded-full transition-all duration-500 ${currentStep === i ? (isDark ? 'bg-neon-cyan shadow-[0_0_10px_#00F0FF]' : 'bg-cyan-700') : 'bg-slate-200 dark:bg-white/5'}`} />
                   ))}
                 </div>
                 <button onClick={nextStep} className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 dark:text-gray-500 hover:text-cyan-700 dark:hover:text-neon-cyan transition-all shadow-sm backdrop-blur-md bg-white/10">
                   <ChevronRight size={24} />
                 </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/10 dark:bg-white/[0.02] backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[3rem] p-6 sm:p-12 relative min-h-[500px] sm:min-h-[650px] flex flex-col order-1 lg:order-2 shadow-inner dark:shadow-2xl transition-colors duration-500">
            <div className="flex-1 relative">
               <AnimatePresence mode="wait">
                  <motion.div key={currentStep} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.6 }} className="h-full">
                    {renderVisual()}
                  </motion.div>
               </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AttentionVisualizer;
