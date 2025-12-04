import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Zap, Wind } from 'lucide-react';
import { Mode } from '../types';
import { GradientBall } from './GradientBall';
import { THEMES } from '../constants';

interface HeroProps {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

export const Hero: React.FC<HeroProps> = ({ mode, setMode }) => {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  // Content for different modes
  const content = {
    pump: {
      title: "ACTIVATE YOUR POTENTIAL",
      desc: "Fuel your brain and body for high-stakes leadership. Turn pressure into power with neuroscience-backed activation protocols.",
      icon: <Zap className="w-6 h-6" />,
      action: "Start Activation"
    },
    calm: {
      title: "RECOVER & RESET",
      desc: "Find clarity in the chaos. Down-regulate your nervous system to restore cognitive function and endurance.",
      icon: <Wind className="w-6 h-6" />,
      action: "Begin Recovery"
    }
  };

  const handleSelect = (selectedMode: Mode) => {
    setMode(selectedMode);
    setHoveredSide(null);
    // Scroll to content if selecting a mode, but allow a small delay for animation
    if (selectedMode !== 'neutral') {
      setTimeout(() => {
        const element = document.getElementById('methodology');
        // Only scroll if we are not already scrolled down (simple check)
        if (window.scrollY < 100) {
            element?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 800);
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20">
      
      {/* Background Ambience */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        animate={{ background: THEMES[mode].bgGradient }}
        transition={{ duration: 1 }}
      />

      {/* Animated Thread Lines (The "Neural Flow") */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none z-0">
        <motion.path
          d="M0,500 Q400,300 800,500 T1600,500"
          fill="none"
          stroke={mode === 'pump' ? '#FF4E02' : mode === 'calm' ? '#398EEA' : '#333'}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M0,600 Q600,800 1200,600 T2000,600"
          fill="none"
          stroke={mode === 'pump' ? '#EA5A9B' : mode === 'calm' ? '#874AE6' : '#333'}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.2 }}
          transition={{ duration: 2.5, delay: 0.2, ease: "easeInOut" }}
        />
      </svg>

      {/* Central Visual */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
        <GradientBall mode={mode} hoveredSide={hoveredSide} />
      </div>

      {/* Split Interaction Layer (Desktop) */}
      <div className="absolute inset-0 z-20 flex flex-col md:flex-row">
        
        {/* Left / Pump Side */}
        <div 
          onClick={() => handleSelect('pump')}
          className={`flex-1 flex flex-col items-center md:items-start justify-center p-8 transition-all duration-500 cursor-pointer
            ${mode === 'calm' 
              ? 'opacity-20 hover:opacity-60 blur-[2px] hover:blur-none scale-95 hover:scale-100' 
              : 'opacity-100'}
          `}
          onMouseEnter={() => setHoveredSide('left')}
          onMouseLeave={() => setHoveredSide(null)}
        >
          <div className="md:ml-20 lg:ml-32 max-w-md text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                PUMP <br /> UP
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Activation protocols for high-performance leadership. Build grit and cognitive stamina.
              </p>
              
              <button
                onClick={(e) => { e.stopPropagation(); handleSelect('pump'); }}
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-transparent border border-gray-700 hover:border-[#FF4E02] transition-colors overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFC20A] to-[#FF4E02] opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="font-bold tracking-widest text-sm uppercase text-white">Activate</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Right / Calm Side */}
        <div 
          onClick={() => handleSelect('calm')}
          className={`flex-1 flex flex-col items-center md:items-end justify-center p-8 transition-all duration-500 cursor-pointer
            ${mode === 'pump' 
              ? 'opacity-20 hover:opacity-60 blur-[2px] hover:blur-none scale-95 hover:scale-100' 
              : 'opacity-100'}
          `}
          onMouseEnter={() => setHoveredSide('right')}
          onMouseLeave={() => setHoveredSide(null)}
        >
          <div className="md:mr-20 lg:mr-32 max-w-md text-center md:text-right">
             <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex flex-col items-center md:items-end"
            >
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
                CALM <br /> DOWN
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Recovery systems for sustained resilience. Clear the noise and regain control.
              </p>
              
              <button
                onClick={(e) => { e.stopPropagation(); handleSelect('calm'); }}
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-transparent border border-gray-700 hover:border-[#398EEA] transition-colors overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#18C8FF] to-[#874AE6] opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="font-bold tracking-widest text-sm uppercase text-white">Recover</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Active State Overlay (When a mode is locked in) */}
      <AnimatePresence>
        {mode !== 'neutral' && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-12 z-30 text-center pointer-events-none"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Current State</span>
              <div className="flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-sm">
                 {content[mode].icon}
                 <span className="font-bold" style={{ color: THEMES[mode].primary }}>{content[mode].title}</span>
              </div>
            </div>
            <motion.div 
               className="mt-4"
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 2 }}
            >
               <span className="text-xs text-gray-600">Scroll to Explore</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};