import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Brain } from 'lucide-react';
import { Mode } from '../types';
import { NAV_ITEMS, THEMES } from '../constants';

interface NavigationProps {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ mode, setMode }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const theme = THEMES[mode];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => setMode('neutral')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <Brain className="w-8 h-8" style={{ color: theme.primary }} />
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-gray-200 transition-colors">
            CRISIS ATHLETE
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors tracking-wide uppercase"
            >
              {item.label}
            </a>
          ))}
          
          <button 
            className="px-6 py-2 rounded-full text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95"
            style={{ 
              background: mode === 'neutral' ? '#333' : theme.gradient 
            }}
          >
            Start Training
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-black border-t border-white/10"
        >
          <div className="flex flex-col p-6 gap-6">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-lg font-medium text-gray-300"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button 
              className="w-full py-4 rounded-xl text-white font-bold"
              style={{ background: theme.gradient }}
            >
              Start Training
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};