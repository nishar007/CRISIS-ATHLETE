import React from 'react';
import { Mode } from '../types';
import { THEMES } from '../constants';
import { User, ShieldAlert, Crosshair, Briefcase } from 'lucide-react';

interface Props {
  mode: Mode;
}

export const Audience: React.FC<Props> = ({ mode }) => {
  const theme = THEMES[mode];

  const audiences = [
    {
      icon: <ShieldAlert className="w-6 h-6" />,
      title: "First Responders",
      desc: "Fire, Police, and Emergency Managers operating in chaotic environments."
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "High-Stakes Executives",
      desc: "Leaders managing organizational crisis, mergers, or public scrutiny."
    },
    {
      icon: <Crosshair className="w-6 h-6" />,
      title: "Military & Defense",
      desc: "Personnel transitioning from active duty or maintaining operational readiness."
    },
    {
      icon: <User className="w-6 h-6" />,
      title: "Healthcare Leaders",
      desc: "Frontline directors dealing with systemic burnout and rapid decision making."
    }
  ];

  return (
    <section className="py-20 border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-12">
          Who is a <span style={{ color: theme.primary }}>Crisis Athlete</span>?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {audiences.map((aud, i) => (
            <div key={i} className="flex flex-col items-center p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="mb-4 p-3 rounded-full bg-black border border-white/10 text-gray-300">
                {aud.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{aud.title}</h3>
              <p className="text-sm text-gray-500 leading-snug max-w-[200px]">
                {aud.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};