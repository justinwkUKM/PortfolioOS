
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, Eye, CornerRightDown, Share2, 
  BookOpen, Mic2, MessageSquare, Binary,
  ShieldCheck, Info
} from 'lucide-react';

const ARCHITECTURES = [
  {
    id: 'encoder',
    title: "The Encoder",
    subtitle: "The Contextual Librarian",
    icon: Eye,
    color: "text-cyan-700 dark:text-neon-cyan",
    borderColor: "border-cyan-700/20 dark:border-neon-cyan/20",
    description: "The Encoder's job is to read and understand. It processes the entire input at once, allowing it to see relationships across the whole sequence simultaneously.",
    analogy: "Think of reading a mystery novel for the second time. Because you've already seen the end, you can understand early clues much better.",
    example: {
      scenario: "Disambiguating the word 'bank'.",
      text: "The river bank was muddy.",
      insight: "The model sees 'river' and 'muddy' at the same time as 'bank', so it immediately knows we're talking about geography, not finance."
    }
  },
  {
    id: 'decoder',
    title: "The Decoder",
    subtitle: "The Confident Storyteller",
    icon: CornerRightDown,
    color: "text-neon-purple",
    borderColor: "border-neon-purple/20",
    description: "The Decoder is built for generation. It creates output one token at a time, strictly following the 'arrow of time'. It is forbidden from seeing the future.",
    analogy: "Like a friend trying to finish your sentence. They don't know the end yet; they can only guess based on the words you've already spoken.",
    example: {
      scenario: "Generating a coherent sentence.",
      text: "The future of AI is...",
      insight: "The model reads 'The future of AI is' and predicts the next most likely word, like 'limitless'. It cannot 'cheat' by looking at words it hasn't written yet."
    }
  },
  {
    id: 'encdec',
    title: "Encoder-Decoder",
    subtitle: "The Master Translator",
    icon: Share2,
    color: "text-slate-800 dark:text-white",
    borderColor: "border-slate-200 dark:border-white/20",
    description: "This hybrid structure combines both worlds. The Encoder creates a 'map of meaning' from one language, and the Decoder uses that map to build a new sequence.",
    analogy: "An interpreter at a global summit. They listen to a full speech in French, capture the essence, and then repeat it in English.",
    example: {
      scenario: "Translating languages.",
      text: "How are you? -> Comment allez-vous?",
      insight: "The Encoder digests the English query. The Decoder then 'queries' that knowledge to generate the correct French equivalent, word by word."
    }
  }
];

const NeuralTopology: React.FC = () => {
  return (
    <section id="topology" className="min-h-screen py-32 px-6 md:px-24 w-full relative bg-transparent transition-colors duration-500">
      <motion.div 
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Intelligence Report Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20 border-b border-slate-100 dark:border-white/5 pb-10">
           <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[2px] w-8 bg-cyan-700 dark:bg-neon-cyan" />
                <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                  <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">0x0F/</span>TOPOLOGY
                </h2>
              </div>
              <p className="text-slate-600 dark:text-gray-400 font-body text-lg max-w-xl transition-colors duration-500">
                Technical Briefing: Deconstructing the structural constraints of neural intelligence.
              </p>
           </div>
           
           <div className="flex flex-col items-end gap-2 font-mono text-[10px] font-bold">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-neon-cyan">
                 <ShieldCheck size={14} className="animate-pulse" />
                 <span>INTELLIGENCE_REPORT_VERIFIED</span>
              </div>
              <div className="text-slate-400 dark:text-gray-700 tracking-[0.3em]">CLASSIFICATION: UNRESTRICTED</div>
           </div>
        </div>

        {/* Architecture Briefing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ARCHITECTURES.map((arch, idx) => (
            <motion.div
              key={arch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-10 rounded-[2.5rem] bg-white/40 dark:bg-white/[0.02] backdrop-blur-md border border-slate-200 dark:border-white/10 flex flex-col h-full group hover:bg-white/60 dark:hover:bg-white/[0.04] transition-all duration-500 shadow-sm dark:shadow-none`}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-2xl bg-white dark:bg-white/5 ${arch.color} shadow-sm dark:shadow-none`}>
                  <arch.icon size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-1 transition-colors duration-500">{arch.title}</h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-1 h-1 rounded-full ${arch.color} animate-pulse`} />
                    <span className="text-[10px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-widest font-bold">{arch.subtitle}</span>
                  </div>
                </div>
              </div>

              {/* Core Description */}
              <div className="space-y-6 flex-1">
                <div className="space-y-2">
                  <span className="text-[9px] font-mono text-slate-400 dark:text-gray-600 uppercase tracking-widest block font-bold">Core Function</span>
                  <p className="text-slate-600 dark:text-gray-300 font-body leading-relaxed transition-colors duration-500">{arch.description}</p>
                </div>

                <div className="p-6 bg-white/40 dark:bg-black/40 backdrop-blur-sm border border-slate-100 dark:border-white/5 rounded-2xl space-y-3 shadow-inner dark:shadow-none">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-widest opacity-80 font-bold">
                    <BookOpen size={12} />
                    <span>The Analogy</span>
                  </div>
                  <p className="text-slate-500 dark:text-gray-400 text-sm italic font-body">"{arch.analogy}"</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/5">
                   <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 dark:text-gray-500 uppercase tracking-[0.3em] font-bold">
                      <Terminal size={12} />
                      <span>Concrete Example</span>
                   </div>
                   <div className="space-y-3">
                      <p className="text-[11px] font-mono text-slate-400 dark:text-white/40 uppercase tracking-tighter font-bold">Scenario: {arch.example.scenario}</p>
                      <div className="p-4 border border-slate-100 dark:border-white/10 rounded-xl bg-white/30 dark:bg-white/[0.01]">
                        <code className="text-cyan-700 dark:text-neon-cyan text-sm font-bold">{arch.example.text}</code>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-gray-500 font-body leading-relaxed transition-colors duration-500">
                        <span className="text-slate-900 dark:text-white font-bold mr-2">Insight:</span>
                        {arch.example.insight}
                      </p>
                   </div>
                </div>
              </div>

              {/* Status Footer */}
              <div className="mt-12 flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-6">
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-white/5" />
                  ))}
                </div>
                <div className="flex items-center gap-2 text-[9px] font-mono text-slate-300 dark:text-gray-700 uppercase font-bold">
                  <Binary size={12} />
                  <span>Module_Ready_0{idx + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Field Note */}
        <div className="mt-20 p-12 bg-white/20 dark:bg-neon-panel/40 backdrop-blur-xl border border-slate-200 dark:border-white/5 rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-10 shadow-sm dark:shadow-none transition-all duration-500">
           <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
           <div className="w-20 h-20 bg-cyan-700/5 dark:bg-neon-cyan/5 rounded-full flex items-center justify-center text-cyan-700 dark:text-neon-cyan shrink-0">
              <Info size={32} />
           </div>
           <div className="space-y-4 text-center md:text-left">
              <h4 className="text-[10px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-[0.5em] font-bold">Scientific Context</h4>
              <p className="text-slate-600 dark:text-gray-400 font-body text-xl max-w-4xl leading-relaxed italic transition-colors duration-500">
                "Understanding these structures is essential because the architecture of a model is not just a container for data—it is the lens through which the machine perceives reality. An Encoder seeks context; a Decoder seeks continuity."
              </p>
              <div className="text-[11px] font-mono text-slate-400 dark:text-gray-600 uppercase tracking-widest font-bold">— R&D Briefing, System Core V.01</div>
           </div>
        </div>
      </motion.div>
    </section>
  );
};

export default NeuralTopology;
