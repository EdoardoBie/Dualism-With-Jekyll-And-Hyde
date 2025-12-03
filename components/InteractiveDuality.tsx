import React, { useState } from 'react';

export const InteractiveDuality: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(50);

  // Calculate values
  const jekyllInfluence = 100 - sliderValue;
  const hydeInfluence = sliderValue;

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl text-gold/90 mb-2">The Scale of Being</h2>
        <p className="font-body italic text-ink-dim">Adjust the balance between the two natures.</p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto border border-gold/20 bg-paper-light p-8 md:p-16 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Background Grid Pattern (Subtle) */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none"></div>

        <div className="flex justify-between items-center h-64 md:h-80 relative z-10">
          
          {/* Jekyll / Apollo */}
          <div className="w-1/2 text-left pr-4 transition-all duration-700 ease-out" style={{ opacity: Math.max(0.2, jekyllInfluence / 100), filter: `blur(${hydeInfluence/40}px)` }}>
            <h3 className="font-display text-4xl md:text-6xl text-ink mb-1 drop-shadow-md">JEKYLL</h3>
            <div className="h-0.5 w-16 bg-plato mb-4 shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>
            <p className="font-display text-xs md:text-sm tracking-[0.2em] text-plato uppercase mb-4 font-bold">The Soul • The Apollonian</p>
            <p className="font-body text-lg text-ink-dim italic leading-tight">
              "Respectability, order, and the suppression of desire."
            </p>
          </div>

          {/* Hyde / Dionysus */}
          <div className="w-1/2 text-right pl-4 transition-all duration-700 ease-out" style={{ opacity: Math.max(0.2, hydeInfluence / 100), filter: `blur(${jekyllInfluence/40}px)` }}>
            <h3 className="font-display text-4xl md:text-6xl text-ink mb-1 drop-shadow-md text-red-500">HYDE</h3>
            <div className="h-0.5 w-16 bg-nietzsche ml-auto mb-4 shadow-[0_0_10px_rgba(251,113,133,0.5)]"></div>
            <p className="font-display text-xs md:text-sm tracking-[0.2em] text-nietzsche uppercase mb-4 font-bold">The Body • The Dionysian</p>
            <p className="font-body text-lg text-ink-dim italic leading-tight">
              "Chaos, instinct, and the breaking of chains."
            </p>
          </div>

        </div>

        {/* Custom Range Input (Golden Mechanism Style) */}
        <div className="relative mt-12 pt-8 border-t border-gold/10">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-paper-light px-4 border border-gold/20 shadow-lg z-20">
             <div className="font-display text-[10px] tracking-widest uppercase text-gold">Equilibrium</div>
          </div>
          
          <div className="relative h-2 bg-black rounded-full overflow-hidden border border-white/10">
             {/* Gradient Bar Background */}
             <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-plato via-transparent to-nietzsche opacity-50"></div>
          </div>

          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderValue} 
            onChange={(e) => setSliderValue(parseInt(e.target.value))}
            className="absolute top-0 w-full h-8 -mt-3 bg-transparent appearance-none cursor-pointer z-30 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:bg-gold [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-paper [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(212,175,55,0.8)]"
          />
          
          {/* Ticks */}
          <div className="flex justify-between mt-4 px-1 opacity-40 font-display text-[10px] text-ink-dim tracking-widest">
             <span>Pure Reason</span>
             <span>•</span>
             <span>•</span>
             <span>•</span>
             <span>Pure Instinct</span>
          </div>
        </div>

      </div>
    </div>
  );
};