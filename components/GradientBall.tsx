import React from 'react';
import { motion } from 'framer-motion';
import { Mode } from '../types';
import { THEMES } from '../constants';

interface GradientBallProps {
  mode: Mode;
  hoveredSide: 'left' | 'right' | null;
}

export const GradientBall: React.FC<GradientBallProps> = ({ mode, hoveredSide }) => {
  // Determine which gradient to show based on hover or active mode
  let activeGradient = THEMES.neutral.gradient;
  let scale = 1;

  if (mode === 'pump') {
    activeGradient = THEMES.pump.gradient;
    scale = 1.2;
  } else if (mode === 'calm') {
    activeGradient = THEMES.calm.gradient;
    scale = 1.2;
  } else {
    // Neutral mode interaction
    if (hoveredSide === 'left') {
      activeGradient = THEMES.pump.gradient;
      scale = 1.1;
    } else if (hoveredSide === 'right') {
      activeGradient = THEMES.calm.gradient;
      scale = 1.1;
    }
  }

  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center pointer-events-none z-10">
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-full blur-3xl opacity-40"
        animate={{
          background: activeGradient,
          scale: scale * 1.2,
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />

      {/* The Core Ball */}
      <motion.div
        className="w-full h-full rounded-full shadow-2xl relative overflow-hidden"
        animate={{
          background: activeGradient,
          scale: scale,
        }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
        style={{
          boxShadow: 'inset -20px -20px 60px rgba(0,0,0,0.5), inset 10px 10px 40px rgba(255,255,255,0.4)'
        }}
      >
        {/* Subtle internal texture/movement */}
        <motion.div 
           className="absolute inset-0 opacity-30 mix-blend-overlay"
           animate={{
             backgroundPosition: ['0% 0%', '100% 100%'],
           }}
           transition={{ 
             duration: 10, 
             repeat: Infinity, 
             repeatType: "reverse" 
           }}
           style={{
             backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8), transparent 60%)',
             backgroundSize: '200% 200%'
           }}
        />
      </motion.div>
    </div>
  );
};