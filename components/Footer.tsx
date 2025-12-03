import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-paper-light py-16 border-t border-white/5 text-center relative z-20">
      <div className="container mx-auto px-6">
        <h3 className="font-display text-2xl text-gold/50 mb-4 tracking-[0.2em] uppercase">Duality</h3>
        <p className="text-ink-dim font-body italic text-lg opacity-60">
          "Man is not truly one, but truly two."
        </p>
        <div className="mt-8 flex justify-center space-x-6 text-[10px] text-ink-dim/40 tracking-[0.3em] uppercase font-display">
          <span>Plato</span>
          <span>•</span>
          <span>Stevenson</span>
          <span>•</span>
          <span>Nietzsche</span>
        </div>
      </div>
    </footer>
  );
};