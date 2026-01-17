
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, Activity, RefreshCcw, Sliders, 
  ArrowRight, Play, Pause, Database, 
  BarChart3, Cpu, ChevronRight, Binary,
  Info, HelpCircle, Target, AlertTriangle,
  Settings2, Layers
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PHASES = [
  {
    title: "Feedforward",
    subtitle: "Inference Path",
    briefing: "Data flows from input to output. At each neuron, we compute a weighted sum ($z = \sum w_i x_i + b$) followed by a non-linear activation (e.g., ReLU) to enable the network to learn complex patterns.",
    visual: "forward"
  },
  {
    title: "Loss Calculation",
    subtitle: "Objective Function",
    briefing: "We measure 'System Error' by comparing predictions to ground truth labels. Using functions like Mean Squared Error (MSE) or Cross-Entropy, we quantify the distance between the current state and the target objective.",
    visual: "loss"
  },
  {
    title: "Backpropagation",
    subtitle: "Gradient Derivation",
    briefing: "We compute the gradient of the loss function with respect to every weight using the Chain Rule of calculus. This 'blame assignment' identifies exactly how much each parameter contributed to the total error.",
    visual: "backward"
  },
  {
    title: "Optimization",
    subtitle: "Parameter Update",
    briefing: "The optimizer (e.g., Adam, SGD) updates weights in the direction that minimizes loss. The update magnitude is governed by the Learning Rate ($\eta$): $w_{new} = w_{old} - \eta \cdot \nabla L$.",
    visual: "update"
  }
];

const NeuralEngine: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const [isAutomated, setIsAutomated] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [learningRate, setLearningRate] = useState(0.01);
  const [lossData, setLossData] = useState<{ epoch: number, loss: number, valLoss: number }[]>([]);
  const [weights, setWeights] = useState([0.5, 0.2, 0.8, -0.4, 0.6, 0.3, -0.1, 0.9]);
  const [showTheory, setShowTheory] = useState(false);
  
  const simulationRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isAutomated) {
      simulationRef.current = setInterval(() => {
        setEpoch(prev => prev + 1);
        setPhase(prev => (prev + 1) % 4);
        
        // Simulate learning kinetics
        setLossData(prev => {
          const lastLoss = prev.length > 0 ? prev[prev.length - 1].loss : 1.0;
          const lastValLoss = prev.length > 0 ? prev[prev.length - 1].valLoss : 1.1;
          
          // Training loss drops exponentially based on LR
          const newLoss = lastLoss * (1 - (learningRate * 0.5));
          // Validation loss follows, but simulates overfitting jitter after ~60 cycles
          const overfittingTrigger = prev.length > 60 ? 1.03 : 1.0;
          const newValLoss = lastValLoss * (1 - (learningRate * 0.45)) * overfittingTrigger + (Math.random() * 0.01 - 0.005);
          
          const newData = [...prev, { 
            epoch: prev.length, 
            loss: Number(newLoss.toFixed(4)), 
            valLoss: Number(newValLoss.toFixed(4)) 
          }];
          return newData.slice(-40); // Maintain fixed buffer window
        });

        // Update visual weight thickness to simulate SGD updates
        setWeights(prev => prev.map(w => w + (Math.random() * 0.1 - 0.05) * learningRate));

      }, 1200); 
    } else {
      if (simulationRef.current) clearInterval(simulationRef.current);
    }
    return () => { if (simulationRef.current) clearInterval(simulationRef.current); };
  }, [isAutomated, learningRate]);

  const resetSimulation = () => {
    setEpoch(0);
    setLossData([]);
    setWeights([0.5, 0.2, 0.8, -0.4, 0.6, 0.3, -0.1, 0.9]);
    setPhase(0);
  };

  return (
    <section id="engine" className="min-h-screen py-32 px-6 md:px-24 w-full relative bg-transparent transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Module Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16 border-b border-slate-100 dark:border-white/5 pb-10 relative">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-cyan-700 dark:bg-neon-cyan" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">0x0C/</span>NEURAL ENGINE
              </h2>
            </div>
            <p className="text-slate-600 dark:text-gray-400 font-body text-lg max-w-xl transition-colors duration-500">
              Training Loop Logic: An interactive deconstruction of stochastic gradient descent and neural convergence.
            </p>
          </div>

          <div className="flex gap-4 items-center">
             <div className="flex flex-col items-end gap-1 px-6 border-r border-slate-100 dark:border-white/5 relative">
                <div className="flex items-center gap-2 group cursor-help" onMouseEnter={() => setShowTheory(true)} onMouseLeave={() => setShowTheory(false)}>
                  <span className="text-[9px] font-mono text-slate-400 dark:text-gray-600 uppercase tracking-widest font-bold">TOTAL_EPOCHS</span>
                  <HelpCircle size={10} className="text-slate-300 dark:text-gray-700 group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors" />
                </div>
                <span className="text-2xl font-mono text-cyan-700 dark:text-neon-cyan font-bold">{epoch.toString().padStart(4, '0')}</span>
                
                {/* Theory Tooltip: Mathematically Verified */}
                <AnimatePresence>
                  {showTheory && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full right-0 mb-4 w-80 p-6 bg-white dark:bg-neon-panel border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 pointer-events-none"
                    >
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-[10px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-widest mb-1 font-bold">Epoch Definition</h4>
                          <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-relaxed">
                            An <strong>Epoch</strong> is exactly one complete pass through the <em>entire</em> training dataset.
                          </p>
                        </div>
                        <div className="h-[1px] bg-slate-100 dark:bg-white/5" />
                        <div>
                          <h4 className="text-[10px] font-mono text-neon-purple uppercase tracking-widest mb-1 font-bold">Kinetics Hierarchy</h4>
                          <div className="space-y-2 mt-2">
                             <div className="flex justify-between text-[10px] font-mono">
                               <span className="text-slate-400">Step (Iteration):</span>
                               <span className="text-slate-900 dark:text-white">1 Batch Update</span>
                             </div>
                             <div className="flex justify-between text-[10px] font-mono">
                               <span className="text-slate-400">Steps / Epoch:</span>
                               <span className="text-slate-900 dark:text-white">Total Samples / Batch Size</span>
                             </div>
                             <div className="flex justify-between text-[10px] font-mono mt-2 pt-2 border-t border-slate-50 dark:border-white/5 italic">
                               <span className="text-cyan-700 dark:text-neon-cyan">Status:</span>
                               <span className="text-cyan-700 dark:text-neon-cyan">Batch Processing Active</span>
                             </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-[-6px] right-8 w-3 h-3 bg-white dark:bg-neon-panel border-r border-b border-slate-200 dark:border-white/10 rotate-45" />
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
             
             <button 
                onClick={() => setIsAutomated(!isAutomated)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-mono text-[10px] font-bold tracking-widest uppercase transition-all ${
                  isAutomated 
                  ? 'bg-neon-purple/20 border border-neon-purple/50 text-neon-purple shadow-[0_0_20px_rgba(112,0,255,0.2)]' 
                  : 'bg-cyan-700/10 border border-cyan-700/30 text-cyan-700 dark:text-neon-cyan'
                }`}
             >
               {isAutomated ? <Pause size={14} /> : <Play size={14} />}
               {isAutomated ? "Halt Training" : "Initialize Loop"}
             </button>
             <button 
                onClick={resetSimulation}
                className="p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
             >
               <RefreshCcw size={18} />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Narrative Briefing */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-10 order-2 lg:order-1">
            <div className="space-y-8">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={phase}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 bg-cyan-700/10 border border-cyan-700/30 rounded text-[10px] font-mono text-cyan-700 dark:text-neon-cyan font-bold uppercase tracking-widest">PHASE_0{phase + 1}</div>
                    <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/5" />
                  </div>
                  <h3 className="text-4xl font-display font-bold text-slate-900 dark:text-white transition-colors duration-500">{PHASES[phase].title}</h3>
                  <p className="text-slate-600 dark:text-gray-400 text-lg leading-relaxed font-body transition-colors duration-500">
                    {PHASES[phase].briefing}
                  </p>

                  <div className="p-6 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded-2xl space-y-4 transition-colors duration-500">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-cyan-700/10 dark:bg-neon-cyan/10 flex items-center justify-center text-cyan-700 dark:text-neon-cyan">
                        {phase === 0 ? <Zap size={20} /> : phase === 1 ? <Target size={20} /> : phase === 2 ? <Activity size={20} /> : <Settings2 size={20} />}
                      </div>
                      <div className="flex-1">
                         <p className="text-[10px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-widest font-bold">Optimization Log</p>
                         <p className="text-sm font-mono text-slate-900 dark:text-white font-bold">
                           {phase === 0 ? "Signal Propagating..." : phase === 1 ? `Loss Calculated: ${lossData.length > 0 ? lossData[lossData.length-1].loss : '1.00'}` : phase === 2 ? "Deriving Gradients..." : "Parameters Calibrating..."}
                         </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-8">
               <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-widest font-bold">
                    <span>Hyperparameter: Learning Rate ($\eta$)</span>
                    <span className="text-cyan-700 dark:text-neon-cyan">{learningRate.toFixed(3)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.001" 
                    max="0.1" 
                    step="0.001"
                    value={learningRate}
                    onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                    className="w-full accent-cyan-700 dark:accent-neon-cyan h-1 bg-slate-200 dark:bg-white/10 rounded-full appearance-none cursor-pointer"
                  />
                  <p className="text-[9px] font-mono text-slate-400 dark:text-gray-600 italic">
                    The Learning Rate scales the magnitude of parameter updates. Optimization stability depends on this balance.
                  </p>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  {PHASES.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => { setPhase(i); setIsAutomated(false); }}
                      className={`p-4 rounded-xl border font-mono text-[9px] uppercase tracking-[0.2em] transition-all flex flex-col items-center gap-2 font-bold text-center leading-tight ${
                        phase === i 
                        ? 'bg-cyan-700/10 border-cyan-700/50 text-cyan-700 dark:text-neon-cyan shadow-sm shadow-cyan-500/10' 
                        : 'bg-white/50 dark:bg-white/[0.01] border-slate-200 dark:border-white/5 text-slate-400'
                      }`}
                    >
                      <span className="opacity-50">Step 0{i+1}</span>
                      {p.title}
                    </button>
                  ))}
               </div>
            </div>
          </div>

          {/* Right: Visualization Panel */}
          <div className="lg:col-span-8 flex flex-col gap-6 order-1 lg:order-2">
            
            {/* Network Bay: Visualizing Stochastic Flow */}
            <div className="flex-1 bg-white/40 dark:bg-black/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-12 relative overflow-hidden flex items-center justify-center min-h-[550px] shadow-sm dark:shadow-none transition-colors duration-500">
               <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
               
               <svg className="w-full h-full max-w-2xl max-h-[450px]" viewBox="0 0 800 400">
                  <defs>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3.0" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Weight Matrix Visualization */}
                  <g className="edges">
                    {[
                      { from: [100, 100], to: [400, 50], wIdx: 0 },
                      { from: [100, 100], to: [400, 150], wIdx: 1 },
                      { from: [100, 100], to: [400, 250], wIdx: 2 },
                      { from: [100, 100], to: [400, 350], wIdx: 3 },
                      { from: [100, 300], to: [400, 50], wIdx: 4 },
                      { from: [100, 300], to: [400, 150], wIdx: 5 },
                      { from: [100, 300], to: [400, 250], wIdx: 6 },
                      { from: [100, 300], to: [400, 350], wIdx: 7 },
                      { from: [400, 50], to: [700, 200] },
                      { from: [400, 150], to: [700, 200] },
                      { from: [400, 250], to: [700, 200] },
                      { from: [400, 350], to: [700, 200] },
                    ].map((edge, i) => {
                      const weightVal = edge.wIdx !== undefined ? weights[edge.wIdx] : 0.5;
                      const isUpdating = phase === 3;
                      
                      return (
                        <g key={i}>
                          <motion.line 
                            x1={edge.from[0]} y1={edge.from[1]} 
                            x2={edge.to[0]} y2={edge.to[1]} 
                            stroke="currentColor"
                            strokeWidth={1 + Math.abs(weightVal) * 2}
                            animate={isUpdating ? { 
                              stroke: ["#cbd5e1", "#00F0FF", "#cbd5e1"],
                              strokeWidth: [(1 + Math.abs(weightVal) * 2), (2 + Math.abs(weightVal) * 4), (1 + Math.abs(weightVal) * 2)]
                            } : {}}
                            className={`text-slate-200 dark:text-gray-800 transition-all duration-500`}
                            style={{ opacity: 0.1 + Math.abs(weightVal) * 0.4 }}
                          />
                          {/* Signal Animation: Forward and Backward passes */}
                          <AnimatePresence>
                            {(phase === 0) && (
                              <motion.circle 
                                r="3.5"
                                fill="#00F0FF"
                                filter="url(#glow)"
                                initial={{ cx: edge.from[0], cy: edge.from[1], opacity: 0 }}
                                animate={{ cx: edge.to[0], cy: edge.to[1], opacity: [0, 1, 0] }}
                                transition={{ duration: 0.8, repeat: Infinity, delay: Math.random() * 0.6 }}
                              />
                            )}
                            {(phase === 2) && (
                              <motion.circle 
                                r="3.5"
                                fill="#7000FF"
                                filter="url(#glow)"
                                initial={{ cx: edge.to[0], cy: edge.to[1], opacity: 0 }}
                                animate={{ cx: edge.from[0], cy: edge.from[1], opacity: [0, 1, 0] }}
                                transition={{ duration: 0.8, repeat: Infinity, delay: Math.random() * 0.6 }}
                              />
                            )}
                          </AnimatePresence>
                        </g>
                      );
                    })}
                  </g>

                  {/* Objective Visualization: Target Node */}
                  <AnimatePresence>
                    {phase === 1 && (
                      <g>
                        {/* Ground Truth Anchor */}
                        <motion.circle 
                          cx="785" cy="200" r="14" 
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="fill-none stroke-red-500/60 stroke-2"
                          strokeDasharray="4 3"
                        />
                        <motion.text x="785" y="225" textAnchor="middle" className="text-[8px] font-mono fill-red-500 font-bold uppercase tracking-tight">Ground Truth</motion.text>
                        
                        {/* Error Vector Visualization */}
                        <motion.line 
                          x1="732" y1="200" x2="771" y2="200" 
                          stroke="#ef4444" strokeWidth="2.5" 
                          strokeDasharray="5 2"
                          initial={{ opacity: 0, pathLength: 0 }}
                          animate={{ opacity: 1, pathLength: 1 }}
                          exit={{ opacity: 0 }}
                        />
                        
                        {/* Loss Jitter Pulse */}
                        <motion.circle 
                          cx="751" cy="200" r="12" 
                          className="fill-red-500/15"
                          animate={{ r: [10, 16, 10], opacity: [0.1, 0.4, 0.1] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        />
                      </g>
                    )}
                  </AnimatePresence>

                  {/* Neural Topology: Inputs, Hidden, Output */}
                  <g className="nodes">
                    <circle cx="100" cy="100" r="24" className="fill-white dark:fill-black stroke-slate-200 dark:stroke-white/10 stroke-2" />
                    <circle cx="100" cy="300" r="24" className="fill-white dark:fill-black stroke-slate-200 dark:stroke-white/10 stroke-2" />
                    {[50, 150, 250, 350].map((y, i) => (
                      <circle key={i} cx="400" cy={y} r="24" className="fill-white dark:fill-black stroke-slate-200 dark:stroke-white/10 stroke-2" />
                    ))}
                    <motion.circle 
                      cx="700" cy="200" r="32" 
                      className="fill-white dark:fill-black stroke-cyan-700 dark:stroke-neon-cyan stroke-2"
                      animate={phase === 1 ? { stroke: ["#00F0FF", "#ef4444", "#00F0FF"], strokeWidth: [2, 4, 2] } : {}}
                    />
                  </g>
               </svg>

               <div className="absolute top-10 right-10 flex flex-col items-end gap-2">
                  <div className="flex items-center gap-3">
                     <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Training Interface</span>
                     <div className={`w-3 h-3 rounded-full shadow-[0_0_8px_currentColor] ${phase === 1 ? 'bg-red-500 text-red-500' : 'bg-green-500 text-green-500'}`} />
                  </div>
               </div>
            </div>

            {/* Performance Monitoring: Loss Curve Graph */}
            <div className="h-48 bg-white/40 dark:bg-black/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2rem] p-6 relative flex flex-col transition-colors duration-500 shadow-sm dark:shadow-none">
               <div className="flex justify-between items-center mb-4 px-4">
                  <div className="flex items-center gap-3">
                     <BarChart3 size={16} className="text-cyan-700 dark:text-neon-cyan" />
                     <span className="text-[10px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-widest font-bold">Learning Curve Performance</span>
                  </div>
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyan-700 dark:bg-neon-cyan shadow-[0_0_8px_#00F0FF]" />
                        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Training Loss</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-neon-purple shadow-[0_0_8px_#7000FF]" />
                        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Validation Loss</span>
                     </div>
                  </div>
               </div>
               
               <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lossData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="epoch" hide />
                      <YAxis hide domain={[0, 1.2]} />
                      <Line 
                        type="monotone" 
                        dataKey="loss" 
                        stroke="#00F0FF" 
                        strokeWidth={2} 
                        dot={false} 
                        isAnimationActive={false}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="valLoss" 
                        stroke="#7000FF" 
                        strokeWidth={2} 
                        dot={false} 
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
               </div>
            </div>
          </div>
        </div>

        {/* Simplified Technical Insight Footer */}
        <div className="mt-20 p-12 bg-cyan-700/5 dark:bg-neon-cyan/5 border border-cyan-700/20 dark:border-neon-cyan/20 rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-10 shadow-sm transition-all duration-500">
           <div className="w-20 h-20 bg-white/10 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-full flex items-center justify-center text-cyan-700 dark:text-neon-cyan shrink-0 backdrop-blur-md">
              <Layers size={32} />
           </div>
           <div className="space-y-4 text-center md:text-left">
              <h4 className="text-[10px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-[0.5em] font-bold">Learning Through Refinement</h4>
              <p className="text-slate-600 dark:text-gray-400 font-body text-xl max-w-4xl leading-relaxed italic transition-colors duration-500">
                "Intelligence isn't built in a single moment; it's refined through a million small corrections. While the code provides the structure, it is the process of learning from mistakes that creates true capability. By constantly adjusting based on feedback, we transform a simple algorithm into a system that truly understands."
              </p>
              <div className="text-[11px] font-mono text-slate-400 dark:text-gray-600 uppercase tracking-widest font-bold">— R&D System Intelligence // Accessible Insight</div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default NeuralEngine;
