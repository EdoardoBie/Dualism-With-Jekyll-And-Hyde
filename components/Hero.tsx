import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="prologue" className="relative min-h-screen flex items-center justify-center py-32 md:py-48 overflow-hidden">
      
      {/* Background ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gold/5 rounded-full blur-[120px] pointer-events-none animate-flicker"></div>

      <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center">
        
        {/* Title Block */}
        <div className="mb-16 relative animate-fade-in">
          <h2 className="text-gold/60 font-display tracking-[0.4em] text-xs uppercase mb-8 shadow-black drop-shadow-lg">
            A Philosophical Investigation
          </h2>
          <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-bold text-ink mb-2 leading-none tracking-tighter drop-shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            JEKYLL
          </h1>
          <div className="font-body italic text-5xl text-gold my-4 animate-pulse-glow">
            &
          </div>
          <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-bold text-ink leading-none tracking-tighter drop-shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            HYDE
          </h1>
        </div>

        {/* Separator */}
        <div className="mb-16 opacity-30">
           <svg width="120" height="20" viewBox="0 0 100 20" fill="currentColor" className="text-gold mx-auto">
             <path d="M0,10 C20,10 20,0 40,0 C60,0 60,10 80,10 C100,10 100,20 80,20 C60,20 60,10 40,10 C20,10 20,20 0,20 Z" />
           </svg>
        </div>

        {/* Prologue / Introduction Text (Provided by User) */}
        {/* Styled like a lit page in the darkness */}
        <div className="max-w-3xl mx-auto animate-slide-up" style={{animationDelay: '0.4s'}}>
           <div className="relative p-10 md:p-14">
              {/* Glow behind the text to simulate a nearby candle */}
              <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full opacity-20"></div>
              
              <div className="relative z-10 border-l border-gold/20 pl-8 text-left">
                <h3 className="font-display text-gold/80 text-sm tracking-[0.3em] uppercase mb-6">Prologue</h3>
                
                <p className="font-body text-xl md:text-2xl text-ink leading-relaxed text-justify drop-shadow-md">
                  <span className="drop-cap text-gold">T</span>
                  he theme of the double entity or human duality, so vividly portrayed in <span className="italic text-gold/90">Dr. Jekyll and Mr. Hyde</span>, has deep roots in philosophy. Here is a brief, simple description of how the theories of Plato and Nietzsche relate to this concept.
                </p>
              </div>
           </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 opacity-30">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold to-transparent mx-auto"></div>
      </div>
    </section>
  );
};