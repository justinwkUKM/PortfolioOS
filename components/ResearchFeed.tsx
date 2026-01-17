
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Database, Cpu, Search, RefreshCcw, BookOpen, AlertCircle } from 'lucide-react';
import { fetchLatestAIPapers } from '../services/arxiv';
import { Publication } from '../types';

interface ResearchFeedProps {
  onPapersFound: (found: boolean) => void;
}

const ResearchFeed: React.FC<ResearchFeedProps> = ({ onPapersFound }) => {
  const [papers, setPapers] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestAIPapers();
      setPapers(data);
      const success = data.length > 0;
      onPapersFound(success);
      if (!success) {
        setError("No data packets retrieved from terminal.");
      }
    } catch (err) {
      console.error("ResearchFeed Terminal Error:", err);
      setPapers([]);
      onPapersFound(false);
      setError("Uplink failed: Protocol error.");
    } finally {
      setLoading(false);
      setLastUpdated(new Date());
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Section visibility logic: hide entirely if no papers after load
  if (!loading && papers.length === 0) {
    return null;
  }

  return (
    <section id="research" className="min-h-screen py-32 px-6 md:px-24 w-full relative bg-transparent transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 border-b border-slate-100 dark:border-white/5 pb-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-8 bg-neon-purple" />
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
                <span className="text-slate-400 dark:text-gray-500 font-mono text-xl mr-2">0x1A/</span>INTELLIGENCE FEED
              </h2>
            </div>
            <p className="text-slate-600 dark:text-gray-400 font-body text-lg max-w-xl transition-colors duration-500">
              Live asynchronous uplink to arXiv global research repository. Decrypting latest breakthroughs in AI and Neural Architectures.
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <button 
              onClick={loadData}
              disabled={loading}
              className="flex items-center gap-3 px-6 py-2 bg-cyan-700/5 dark:bg-neon-cyan/5 border border-cyan-700/20 dark:border-neon-cyan/20 rounded-full text-cyan-700 dark:text-neon-cyan hover:bg-cyan-700/10 dark:hover:bg-neon-cyan/10 transition-all font-mono text-[10px] font-bold tracking-widest uppercase disabled:opacity-50"
            >
              <RefreshCcw size={14} className={loading ? "animate-spin" : ""} />
              {loading ? "Re-aligning Neural Link..." : "Refresh Uplink"}
            </button>
            <div className="font-mono text-[9px] text-slate-400 dark:text-gray-600 uppercase tracking-widest font-bold">
              Last Sync: {lastUpdated.toLocaleTimeString()}
            </div>
          </div>
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-40 gap-6"
              >
                <div className="relative">
                  <Cpu size={48} className="text-cyan-700 dark:text-neon-cyan animate-pulse" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-4 border border-dashed border-cyan-700/30 dark:border-neon-cyan/30 rounded-full"
                  />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="font-mono text-xs text-cyan-700 dark:text-neon-cyan animate-pulse uppercase tracking-[0.3em] font-bold">Scanning Repository Node: export.arxiv.org</p>
                  <div className="w-48 h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ x: [-200, 200] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-1/2 h-full bg-cyan-700 dark:bg-neon-cyan"
                    />
                  </div>
                </div>
              </motion.div>
            ) : error && papers.length === 0 ? (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-40 text-center"
              >
                <AlertCircle className="text-neon-purple mb-4" size={32} />
                <p className="text-slate-500 dark:text-gray-400 font-mono text-sm uppercase tracking-widest">{error}</p>
                <button 
                  onClick={loadData}
                  className="mt-6 text-cyan-700 dark:text-neon-cyan text-xs font-mono font-bold hover:underline underline-offset-4"
                >
                  RETRY_CONNECTION
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {papers.map((paper, idx) => (
                  <motion.a 
                    key={paper.id}
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group relative p-8 rounded-3xl bg-white/40 dark:bg-white/[0.02] backdrop-blur-md border border-slate-200 dark:border-white/5 hover:border-cyan-700/40 dark:hover:border-neon-cyan/40 hover:bg-white/60 dark:hover:bg-white/[0.04] transition-all duration-500 overflow-hidden flex flex-col h-full shadow-sm dark:shadow-none"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-all">
                      <ExternalLink size={20} />
                    </div>
                    
                    <div className="flex items-center gap-3 mb-6">
                      <div className="px-2 py-1 bg-slate-100 dark:bg-white/5 rounded text-[9px] font-mono text-slate-400 dark:text-gray-500 font-bold uppercase">
                        {paper.published}
                      </div>
                      <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/5" />
                      <div className="text-[9px] font-mono text-neon-purple font-bold tracking-widest uppercase">arXiv.cs.AI</div>
                    </div>

                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mb-4 line-clamp-2 leading-tight group-hover:text-cyan-700 dark:group-hover:text-neon-cyan transition-colors duration-300">
                      {paper.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 dark:text-gray-400 font-body mb-6 line-clamp-3 leading-relaxed transition-colors duration-500">
                      {paper.summary}
                    </p>

                    <div className="mt-auto pt-6 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <BookOpen size={12} className="text-slate-400 dark:text-gray-600 shrink-0" />
                        <span className="text-[10px] font-mono text-slate-400 dark:text-gray-500 truncate font-bold">
                          {paper.authors.join(', ')}
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-cyan-700 dark:text-neon-cyan uppercase tracking-tighter shrink-0 font-bold">Decrypt Specs</span>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-700/20 dark:via-neon-cyan/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-slate-50/50 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-[2rem] transition-colors duration-500">
          <div className="flex items-center gap-4">
            <Database size={20} className="text-slate-400 dark:text-gray-600" />
            <p className="text-[10px] font-mono text-slate-500 dark:text-gray-500 uppercase tracking-widest leading-relaxed font-bold">
              Autonomous search routine established. Dynamic sorting by relevance and temporal proximity.
            </p>
          </div>
          <div className="flex items-center gap-2 text-cyan-700 dark:text-neon-cyan font-mono text-[10px] font-bold">
            <Search size={14} />
            <span className="animate-pulse tracking-widest">QUERY_NODE_ACTIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchFeed;
