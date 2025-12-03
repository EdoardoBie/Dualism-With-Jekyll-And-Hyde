import React from 'react';
import { PhilosophyCardProps } from '../types';

export const PhilosophyCard: React.FC<PhilosophyCardProps> = ({ 
  title, 
  philosopher, 
  concept, 
  description, 
  quote, 
  theme 
}) => {
  const isPlato = theme === 'plato';
  const accentColor = isPlato ? 'text-plato' : 'text-nietzsche';
  const borderColor = isPlato ? 'border-plato/30' : 'border-nietzsche/30';

  return (
    <div className={`relative p-8 border ${borderColor} bg-paper-light hover:bg-paper-lighter transition-all duration-500 group shadow-lg`}>
      {/* Corner Accents */}
      <div className={`absolute top-0 left-0 w-4 h-4 border-t border-l transition-colors ${isPlato ? 'border-plato' : 'border-nietzsche'}`}></div>
      <div className={`absolute bottom-0 right-0 w-4 h-4 border-b border-r transition-colors ${isPlato ? 'border-plato' : 'border-nietzsche'}`}></div>

      <div className="mb-8">
        <h4 className={`text-xs font-display tracking-[0.2em] uppercase mb-2 ${accentColor} opacity-70`}>
          {philosopher}
        </h4>
        <h3 className="font-display text-2xl text-ink group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>
        <div className="h-px w-8 bg-white/10 mt-4 mb-1 group-hover:w-full transition-all duration-700"></div>
      </div>

      <p className="font-body text-xl text-ink-dim mb-8 leading-relaxed">
        {description}
      </p>

      <div className="relative pl-6 py-2 border-l border-white/10">
        <p className="font-body italic text-ink text-lg opacity-90">
          "{quote}"
        </p>
      </div>
      
      <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-ink-dim font-display tracking-widest uppercase">
        <span>Concept</span>
        <span className={accentColor}>{concept}</span>
      </div>
    </div>
  );
};