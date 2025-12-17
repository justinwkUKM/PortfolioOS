import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Cpu } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Identity' },
  { id: 'about', label: 'Protocol' },
  { id: 'skills', label: 'Modules' },
  { id: 'projects', label: 'Output' },
  { id: 'experience', label: 'Logs' },
  { id: 'contact', label: 'Uplink' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Floating Pill */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-neon-panel/60 backdrop-blur-md border border-neon-cyan/20 shadow-[0_0_20px_rgba(0,240,255,0.1)]"
      >
        <div 
          onClick={() => scrollToSection('hero')}
          className="cursor-pointer text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] transition-all"
        >
          <Cpu size={24} />
        </div>

        <div className="w-[1px] h-6 bg-white/10" />

        <div className="flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-[10px] font-mono tracking-widest text-gray-400 hover:text-neon-cyan transition-colors uppercase"
            >
              {item.label}
            </button>
          ))}
        </div>
      </motion.nav>

      {/* Mobile Nav Toggle */}
      <div className="fixed top-4 right-4 z-50 md:hidden">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-neon-panel/80 backdrop-blur border border-neon-cyan/30 rounded-full text-neon-cyan"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-neon-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-2xl font-display font-bold text-white hover:text-neon-cyan tracking-widest uppercase"
            >
              {item.label}
            </button>
          ))}
        </motion.div>
      )}
    </>
  );
};

export default Navbar;