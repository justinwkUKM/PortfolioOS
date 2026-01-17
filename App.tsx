
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import PortfolioField from './components/PortfolioField';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AttentionVisualizer from './components/AttentionVisualizer';
import NeuralEngine from './components/NeuralEngine';
import NeuralTopology from './components/NeuralTopology';
import ResearchFeed from './components/ResearchFeed';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [showResearch, setShowResearch] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <main className="relative text-slate-900 dark:text-white selection:bg-neon-cyan selection:text-black min-h-screen bg-[#F8F9FA] dark:bg-[#020202] transition-colors duration-500 overflow-x-hidden">
      {/* Interactive Layer */}
      <PortfolioField isDark={isDark} />
      
      {/* UI Layer */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} showIntelligence={showResearch} />
      
      <div className="relative z-10 flex flex-col items-center bg-transparent pointer-events-none children:pointer-events-auto">
        <div className="w-full pointer-events-auto"><Hero /></div>
        <div className="w-full pointer-events-auto"><About /></div>
        <div className="w-full pointer-events-auto"><Skills /></div>
        <div className="w-full pointer-events-auto"><Projects /></div>
        <div className="w-full pointer-events-auto"><Experience /></div>
        <div className="w-full pointer-events-auto"><Contact /></div>
        <div className="w-full pointer-events-auto"><AttentionVisualizer /></div>
        <div className="w-full pointer-events-auto"><NeuralEngine /></div>
        <div className="w-full pointer-events-auto"><NeuralTopology /></div>
        <div className="w-full pointer-events-auto">
          <ResearchFeed onPapersFound={setShowResearch} />
        </div>
        
        <footer className="w-full py-12 text-center border-t border-slate-200 dark:border-white/5 bg-slate-50/10 dark:bg-black/10 backdrop-blur-sm pointer-events-auto">
          <p className="text-slate-500 dark:text-gray-500 text-[10px] font-mono uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} Waqas Khalid Obeidy • All Systems Operational • 0x88F2
          </p>
        </footer>
      </div>
    </main>
  );
};

export default App;
