import React from 'react';
import { motion } from 'framer-motion';
import { Mode } from '../types';
import { THEMES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

interface Props {
  mode: Mode;
}

export const Programs: React.FC<Props> = ({ mode }) => {
  const theme = THEMES[mode];

  const programs = [
    {
      title: "Activation Workshops",
      category: "Team Training",
      desc: "Rally the team for an all-night Emergency Operations Center (EOC) activation or high-stakes launch.",
      gradient: "from-[#FFC20A] to-[#FF4E02]",
      highlight: "High Energy"
    },
    {
      title: "Recovery Labs",
      category: "Individual & Team",
      desc: "Physiological reset protocols before walking into a Mayoral briefing, Senate hearing, or critical negotiation.",
      gradient: "from-[#18C8FF] to-[#874AE6]",
      highlight: "Deep Focus"
    },
    {
      title: "Leadership Resilience",
      category: "Executive Coaching",
      desc: "Long-term durability training. Build the neural pathways required to sustain leadership without burnout.",
      gradient: "from-gray-700 to-gray-500",
      highlight: "Endurance"
    }
  ];

  return (
    <section id="programs" className="py-24 bg-black relative">
       <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
           <div>
             <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>
               Our Programs
             </h3>
             <h2 className="text-3xl md:text-5xl font-bold text-white">
               Train for the <br/> Moment.
             </h2>
           </div>
           <p className="text-gray-400 max-w-md mt-6 md:mt-0">
             Practical tools and coachable skills. No fluff, no buzzwords. 
             Just science-backed protocols for real-world application.
           </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((prog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-[#0A0A0A] border border-white/5 hover:border-white/20 transition-all duration-300"
            >
              <div className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r ${prog.gradient} opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 border border-white/10 px-2 py-1 rounded">
                  {prog.category}
                </span>
                <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                {prog.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                {prog.desc}
              </p>

              <div className="flex items-center gap-2">
                 <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${prog.gradient}`} />
                 <span className="text-xs text-gray-300 font-medium">{prog.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>
       </div>
    </section>
  );
};