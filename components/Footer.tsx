import React from 'react';
import { Brain, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Mode } from '../types';
import { THEMES } from '../constants';

export const Footer: React.FC<{ mode: Mode }> = ({ mode }) => {
  const theme = THEMES[mode];

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-10">
          <div>
             <div className="flex items-center gap-2 mb-6">
                <Brain className="w-6 h-6" style={{ color: theme.primary }} />
                <span className="text-lg font-bold tracking-tight text-white">CRISIS ATHLETE</span>
             </div>
             <p className="text-gray-500 max-w-xs">
               Rewiring leadership for the modern crisis. <br/>
               Train your brain. Master your state.
             </p>
          </div>

          <div className="grid grid-cols-2 gap-12">
            <div>
              <h4 className="text-white font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Methodology</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Programs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Labs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <p className="text-xs text-gray-600">© 2025 Crisis Athlete. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <a href="#" className="text-gray-600 hover:text-white transition-colors"><Twitter size={20}/></a>
             <a href="#" className="text-gray-600 hover:text-white transition-colors"><Linkedin size={20}/></a>
             <a href="#" className="text-gray-600 hover:text-white transition-colors"><Instagram size={20}/></a>
          </div>
        </div>
      </div>
    </footer>
  );
};