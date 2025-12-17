import React from 'react';
import Navbar from './components/Navbar';
import PortfolioField from './components/PortfolioField';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <main className="relative text-white selection:bg-neon-cyan selection:text-black min-h-screen bg-black">
      <PortfolioField />
      <Navbar />
      
      <div className="relative z-10 flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        
        <footer className="w-full py-12 text-center border-t border-white/5 bg-black/40 backdrop-blur-xl">
          <p className="text-gray-500 text-[10px] font-mono uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} Waqas Khalid Obeidy • All Systems Operational • 0x88F2
          </p>
        </footer>
      </div>
    </main>
  );
};

export default App;