import React from 'react';
import { motion } from 'framer-motion';
import { Mode } from '../types';
import { THEMES } from '../constants';
import { Layers, Zap, Brain, Globe } from 'lucide-react';

interface Props {
  mode: Mode;
}

export const About: React.FC<Props> = ({ mode }) => {
  const theme = THEMES[mode];

  const pillars = [
    { label: 'Neuroscience & Regulation', icon: Brain },
    { label: 'Sports Psychology', icon: Zap },
    { label: 'Crisis Management', icon: Globe },
    { label: 'System Dynamics', icon: Layers },
  ];

  return (
    <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>
              About The Brand
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Grit meets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
                cognitive recovery.
              </span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Crisis Athlete isn’t a standard coaching, wellness, or corporate training brand. 
                It’s about high-stakes leadership, recovery, and human endurance under pressure.
              </p>
              <p>
                We integrate industrial psychology, family systems, and emergency management principles 
                to build leaders who can navigate the storm without losing their center.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm font-semibold text-gray-300">
                  <pillar.icon className="w-5 h-5 text-gray-500" />
                  {pillar.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Visual Element */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent rounded-2xl" />
          <motion.div 
            className="relative z-10 p-8 border border-white/10 rounded-2xl bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-bold text-white mb-4">The Dual State Framework</h4>
            <p className="text-gray-400 mb-6 text-sm">
              Just like an athlete switches between explosive power and deep recovery, 
              leaders must master the ability to toggle between states.
            </p>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gradient-to-r from-[#FF4E02]/10 to-transparent border-l-2 border-[#FF4E02]">
                <strong className="block text-[#FF4E02] text-xs uppercase tracking-wider mb-1">State 1</strong>
                <span className="text-white font-semibold">Pump Up (Activation)</span>
                <p className="text-gray-500 text-xs mt-1">Momentum, drive, and rally.</p>
              </div>
              
              <div className="p-4 rounded-lg bg-gradient-to-r from-[#398EEA]/10 to-transparent border-l-2 border-[#398EEA]">
                <strong className="block text-[#398EEA] text-xs uppercase tracking-wider mb-1">State 2</strong>
                <span className="text-white font-semibold">Calm Down (Recovery)</span>
                <p className="text-gray-500 text-xs mt-1">Breath space, reset, and clarity.</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};