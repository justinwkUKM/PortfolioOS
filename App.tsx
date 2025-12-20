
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
import NeuralTopology from './components/NeuralTopology';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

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
    <main className="relative text-slate-900 dark:text-white selection:bg-neon-cyan selection:text-black min-h-screen bg-white dark:bg-black transition-colors duration-500">
      <PortfolioField isDark={isDark} />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      <div className="relative z-10 flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <AttentionVisualizer />
        <NeuralTopology />
        
        <footer className="w-full py-12 text-center border-t border-slate-200 dark:border-white/5 bg-slate-50/40 dark:bg-black/40 backdrop-blur-xl">
          <p className="text-slate-500 dark:text-gray-500 text-[10px] font-mono uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} Waqas Khalid Obeidy • All Systems Operational • 0x88F2
          </p>
        </footer>
      </div>
    </main>
  );
};

export default App;
