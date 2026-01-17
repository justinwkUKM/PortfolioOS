
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Sun, Moon } from 'lucide-react';

const baseNavItems = [
  { id: 'hero', label: 'Identity' },
  { id: 'about', label: 'Protocol' },
  { id: 'skills', label: 'Modules' },
  { id: 'projects', label: 'Output' },
  { id: 'experience', label: 'Logs' },
  { id: 'contact', label: 'Uplink' },
  { id: 'attention', label: 'Neural' },
  { id: 'engine', label: 'Engine' },
  { id: 'topology', label: 'Topology' },
];

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  showIntelligence: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme, showIntelligence }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = showIntelligence 
    ? [...baseNavItems, { id: 'research', label: 'Intelligence' }] 
    : baseNavItems;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Nav */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-4 lg:gap-6 px-6 lg:px-8 py-3 rounded-full bg-white/70 dark:bg-neon-panel/60 backdrop-blur-md border border-slate-200 dark:border-neon-cyan/20 shadow-lg dark:shadow-[0_0_20px_rgba(0,240,255,0.1)] transition-all duration-500"
      >
        <div 
          onClick={() => scrollToSection('hero')}
          className="cursor-pointer text-slate-800 dark:text-neon-cyan hover:text-cyan-700 dark:hover:text-neon-cyan dark:hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] transition-all"
        >
          <Cpu size={22} />
        </div>

        <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10" />

        <div className="flex gap-3 lg:gap-4 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-[8px] lg:text-[9px] font-mono font-bold tracking-widest text-slate-500 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-neon-cyan transition-colors uppercase whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10" />

        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 dark:text-gray-400 hover:text-neon-purple dark:hover:text-neon-cyan transition-colors relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div key="moon" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                <Moon size={18} />
              </motion.div>
            ) : (
              <motion.div key="sun" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                <Sun size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </motion.nav>

      {/* Mobile Nav Toggle */}
      <div className="fixed top-4 right-4 z-50 md:hidden flex gap-2">
        <button 
          onClick={toggleTheme}
          className="p-3 bg-white/80 dark:bg-neon-panel/80 backdrop-blur border border-slate-200 dark:border-neon-cyan/30 rounded-full text-slate-600 dark:text-cyan-700 shadow-md"
        >
          {isDark ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-white/80 dark:bg-neon-panel/80 backdrop-blur border border-slate-200 dark:border-neon-cyan/30 rounded-full text-slate-600 dark:text-cyan-700 shadow-md"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-neon-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden transition-colors duration-500"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-2xl font-display font-bold text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-neon-cyan tracking-widest uppercase"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
