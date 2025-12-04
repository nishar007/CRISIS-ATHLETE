import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Methodology } from './components/Methodology';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { Audience } from './components/Audience';
import { Footer } from './components/Footer';
import { Mode } from './types';

function App() {
  const [mode, setMode] = useState<Mode>('neutral');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      <Navigation mode={mode} setMode={setMode} />
      
      <main>
        <Hero mode={mode} setMode={setMode} />
        
        <Methodology mode={mode} />
        
        <About mode={mode} />

        <Audience mode={mode} />
        
        <Programs mode={mode} />
        
        {/* Call to Action Section */}
        <section className="py-32 px-6 border-t border-white/5 relative overflow-hidden bg-[#050505]">
             <div className="absolute inset-0 bg-white/5 -skew-y-3 transform origin-top-left scale-150 opacity-10 pointer-events-none" />
             <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                  Ready to train?
                </h2>
                <p className="text-gray-400 mb-10 text-xl leading-relaxed max-w-2xl mx-auto">
                  Whether you need to activate for a crisis or recover from one, 
                  the Crisis Athlete system provides the tools to endure.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-10 py-5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors text-lg">
                    Get in Touch
                  </button>
                  <button className="px-10 py-5 bg-transparent border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-colors text-lg">
                    View Labs
                  </button>
                </div>
             </div>
        </section>
      </main>

      <Footer mode={mode} />
    </div>
  );
}

export default App;