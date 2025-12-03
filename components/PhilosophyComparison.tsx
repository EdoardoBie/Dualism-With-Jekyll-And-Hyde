import React from 'react';

export const PhilosophyComparison: React.FC = () => {
  return (
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="text-center mb-20">
        <h2 className="font-display text-3xl text-gold/80 mb-4 tracking-widest uppercase">The Theoretical Framework</h2>
        <div className="h-px w-24 bg-gold/30 mx-auto"></div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative">
        
        {/* Vertical Divider (only visible on large screens) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent -translate-x-1/2"></div>

        {/* PLATO SECTION */}
        <div className="relative group">
          <div className="md:pr-8">
            <div className="mb-6 inline-block">
               <h3 className="font-display text-4xl text-plato mb-1">Plato</h3>
               <div className="h-px w-full bg-plato/30"></div>
            </div>
            
            <h4 className="font-body italic text-2xl text-ink-dim mb-8">
              and the Dualism of Body and Soul
            </h4>

            <div className="font-body text-lg leading-loose text-ink mb-8 text-justify opacity-90">
              <p>
                Plato, an ancient Greek philosopher, introduced the fundamental concept of <span className="text-plato font-bold">Dualism</span>, which divides the human being into two distinct, often conflicting, parts:
              </p>
            </div>

            <div className="space-y-8 mb-10 bg-paper-light/50 p-8 border border-white/5 shadow-2xl relative overflow-hidden">
               {/* Subtle highlight */}
               <div className="absolute top-0 left-0 w-1 h-full bg-plato/50"></div>
               
              <div>
                <span className="font-display text-plato font-bold uppercase text-sm tracking-widest block mb-2">The Soul (Anima)</span>
                <p className="font-body text-lg text-ink/80">
                  This is the immortal, rational part, the source of goodness, virtue, and knowledge.
                </p>
              </div>
              <div className="h-px w-full bg-white/5"></div>
              <div>
                <span className="font-display text-ink-dim font-bold uppercase text-sm tracking-widest block mb-2">The Body (Corpo)</span>
                <p className="font-body text-lg text-ink/80">
                  This is the mortal, material part, tied to the physical world and the source of base passions, desires, and corruption.
                </p>
              </div>
            </div>

            <div className="relative pl-6 py-2">
               <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-plato/0 via-plato to-plato/0"></div>
               <h5 className="font-display text-xs font-bold uppercase tracking-widest text-plato mb-3">Relation to Jekyll and Hyde</h5>
               <p className="font-body text-lg text-ink leading-relaxed italic opacity-80">
                 Plato's dualism can be seen as the foundation of the story. Dr. Jekyll represents the Soul and its commitment to respectability and reason. Mr. Hyde embodies the untamed Body and its purely physical, amoral appetites. Jekyll's experiment is an attempt to physically separate the rational self from the corrupting influence of the body's desires.
               </p>
            </div>
          </div>
        </div>

        {/* NIETZSCHE SECTION */}
        <div className="relative group">
          <div className="md:pl-8 md:text-right">
            <div className="mb-6 inline-block text-right w-full">
               <h3 className="font-display text-4xl text-nietzsche mb-1">Nietzsche</h3>
               <div className="h-px w-full bg-nietzsche/30"></div>
            </div>

            <h4 className="font-body italic text-2xl text-ink-dim mb-8">
              and the Apollonian vs. Dionysian
            </h4>

            <div className="font-body text-lg leading-loose text-ink mb-8 text-justify md:text-right opacity-90">
              <p>
                Friedrich Nietzsche, a German philosopher, explored duality through the lens of ancient Greek culture, defining two contrasting forces that shape life and art:
              </p>
            </div>

            <div className="space-y-8 mb-10 bg-paper-light/50 p-8 border border-white/5 shadow-2xl relative overflow-hidden md:text-right">
               {/* Subtle highlight */}
               <div className="absolute top-0 right-0 w-1 h-full bg-nietzsche/50"></div>

              <div>
                <span className="font-display text-ink-dim font-bold uppercase text-sm tracking-widest block mb-2">The Apollonian</span>
                <p className="font-body text-lg text-ink/80">
                  Represents order, reason, clarity, and form. It is the force of individual boundaries and societal rules.
                </p>
              </div>
              <div className="h-px w-full bg-white/5"></div>
              <div>
                <span className="font-display text-nietzsche font-bold uppercase text-sm tracking-widest block mb-2">The Dionysian</span>
                <p className="font-body text-lg text-ink/80">
                  Represents chaos, instinct, intoxication, and passion. It is the force that breaks boundaries and embraces the raw, vital energy of life.
                </p>
              </div>
            </div>

            <div className="relative pl-6 md:pl-0 md:pr-6 py-2 text-left md:text-right">
               <div className="absolute left-0 md:left-auto md:right-0 top-0 bottom-0 w-px bg-gradient-to-b from-nietzsche/0 via-nietzsche to-nietzsche/0"></div>
               <h5 className="font-display text-xs font-bold uppercase tracking-widest text-nietzsche mb-3">Relation to Jekyll and Hyde</h5>
               <p className="font-body text-lg text-ink leading-relaxed italic opacity-80">
                 Dr. Jekyll is the ultimate Apollonian figure of Victorian society: a man obsessed with maintaining a perfect, ordered, and respectable social form. Mr. Hyde is the pure Dionysian force unleashed: a creature of absolute chaos and instinct, completely free from the constraints of reason or morality. The novel shows the catastrophic result when the Apollonian (Jekyll) tries to suppress and fully separate the Dionysian (Hyde) rather than integrating it.
               </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};