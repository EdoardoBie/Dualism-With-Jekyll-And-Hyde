import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { PhilosophyComparison } from './components/PhilosophyComparison';
import { InteractiveDuality } from './components/InteractiveDuality';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen text-ink selection:bg-gold selection:text-paper-light relative">
      
      {/* Atmosphere Layers */}
      <div className="candle-light"></div>
      <div className="candle-warmth"></div>

      {/* Navigation / Header */}
      <nav className={`fixed top-0 left-0 w-full z-[60] transition-all duration-700 ${scrolled ? 'bg-paper/80 backdrop-blur-sm py-4 border-b border-gold/10' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-display text-lg md:text-xl font-bold tracking-widest text-gold border border-gold/30 px-3 py-1 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            DUALITY
          </div>
          <div className="hidden md:flex space-x-8 font-display text-xs font-bold tracking-widest text-ink-dim uppercase">
            <a href="#prologue" className="hover:text-gold transition-colors duration-300">Prologue</a>
            <a href="#philosophy" className="hover:text-gold transition-colors duration-300">The Theory</a>
            <a href="#duality" className="hover:text-gold transition-colors duration-300">Balance</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-[1600px] mx-auto">
        <Hero />
        
        <section id="philosophy" className="py-32 relative">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-paper-light/30 to-transparent pointer-events-none"></div>
          <PhilosophyComparison />
        </section>

        <section id="duality" className="py-32 relative border-t border-gold/5">
          <InteractiveDuality />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;