import React from 'react';
import { motion } from 'framer-motion';
import { Mode } from '../types';
import { THEMES } from '../constants';
import { Brain, Activity, Heart, Shield } from 'lucide-react';

interface Props {
  mode: Mode;
}

export const Methodology: React.FC<Props> = ({ mode }) => {
  const theme = THEMES[mode];

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Neuroscience Backed",
      desc: "We don't guess. We use proven protocols to manage cortisol and optimize dopamine."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Performance Under Pressure",
      desc: "Learn to maintain executive function when the stakes are highest."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Physiological Reset",
      desc: "Tools to shift your autonomic nervous system from fight-or-flight to focus."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Resilient Leadership",
      desc: "Build a system that doesn't just survive crisis, but thrives in it."
    }
  ];

  return (
    <section id="methodology" className="relative py-24 bg-black overflow-hidden">
       {/* Background thread decoration */}
       <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
         <div className="mb-16 md:w-2/3">
           <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>
             The Methodology
           </h3>
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
             Not corporate wellness. <br/>
             <span className="text-transparent bg-clip-text" style={{ backgroundImage: theme.gradient }}>
               This is cognitive endurance.
             </span>
           </h2>
           <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
             Crisis Athlete integrates industrial psychology, neuroscience, and emergency management principles to build leaders who are unbreakable.
           </p>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
           {features.map((f, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group"
             >
               <div 
                 className="mb-6 p-4 rounded-full w-fit bg-white/5 group-hover:scale-110 transition-transform duration-300"
                 style={{ color: mode === 'neutral' ? '#fff' : theme.primary }}
               >
                 {f.icon}
               </div>
               <h4 className="text-xl font-bold text-white mb-3">{f.title}</h4>
               <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
             </motion.div>
           ))}
         </div>
       </div>
    </section>
  );
};