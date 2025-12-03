import React, { useState, useRef, useEffect } from 'react';
import { Message, Philosopher } from '../types';
import { generatePhilosophicalResponse } from '../services/geminiService';
import { INITIAL_CHAT_MESSAGE } from '../constants';

export const AIGuide: React.FC = () => {
  const [activePhilosopher, setActivePhilosopher] = useState<Philosopher>(Philosopher.NIETZSCHE);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: INITIAL_CHAT_MESSAGE, timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await generatePhilosophicalResponse(input, activePhilosopher);
      const aiMsg: Message = { 
        role: 'model', 
        content: responseText, 
        philosopher: activePhilosopher,
        timestamp: Date.now() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const isPlato = activePhilosopher === Philosopher.PLATO;

  return (
    <div className="container mx-auto px-6 max-w-4xl">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl text-gold/90 mb-2">The Dialectic</h2>
        <p className="text-ink-dim font-serif italic">A correspondence in the dark.</p>
      </div>

      {/* Selector */}
      <div className="flex justify-center mb-8">
        <div className="bg-paper-light border border-white/10 p-1 flex shadow-2xl">
          <button
            onClick={() => setActivePhilosopher(Philosopher.PLATO)}
            className={`px-8 py-2 font-display text-sm tracking-widest uppercase transition-all duration-300 border ${isPlato ? 'bg-plato/20 text-plato border-plato/50 shadow-[0_0_15px_rgba(96,165,250,0.2)]' : 'text-ink-dim border-transparent hover:text-ink hover:bg-white/5'}`}
          >
            Plato
          </button>
          <button
            onClick={() => setActivePhilosopher(Philosopher.NIETZSCHE)}
            className={`px-8 py-2 font-display text-sm tracking-widest uppercase transition-all duration-300 border ${!isPlato ? 'bg-nietzsche/20 text-nietzsche border-nietzsche/50 shadow-[0_0_15px_rgba(251,113,133,0.2)]' : 'text-ink-dim border-transparent hover:text-ink hover:bg-white/5'}`}
          >
            Nietzsche
          </button>
        </div>
      </div>

      {/* Transcript Box */}
      <div className={`bg-paper-light border transition-colors duration-500 ${isPlato ? 'border-plato/20' : 'border-nietzsche/20'} shadow-2xl relative`}>
        
        {/* Messages Area */}
        <div ref={scrollRef} className="h-[500px] overflow-y-auto p-8 space-y-8 relative z-10 bg-[#0f0e0d]">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            
            return (
              <div key={idx} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                
                {/* Speaker Label */}
                <div className="mb-2 font-display text-[10px] uppercase tracking-[0.2em] text-ink-dim/50">
                   {isUser ? 'You' : msg.philosopher}
                </div>

                <div className={`max-w-[85%] p-6 border border-white/5 ${
                  isUser 
                    ? 'bg-paper-lighter text-ink shadow-md' 
                    : 'bg-transparent text-ink-dim'
                }`}>
                  <p className="font-body text-xl leading-relaxed">
                    {msg.content}
                  </p>
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="flex justify-start">
               <div className="p-4 flex items-center space-x-2 opacity-50">
                 <div className="w-1 h-1 bg-gold rounded-full animate-bounce"></div>
                 <div className="w-1 h-1 bg-gold rounded-full animate-bounce delay-100"></div>
                 <div className="w-1 h-1 bg-gold rounded-full animate-bounce delay-200"></div>
               </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/5 bg-paper-light relative z-10">
          <div className="flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isPlato ? "Inquire about the nature of the Soul..." : "Challenge the morals of society..."}
              className="flex-1 bg-[#0f0e0d] border border-white/10 px-6 py-4 text-ink focus:outline-none focus:border-gold/30 font-body text-xl placeholder-ink-dim/30 transition-colors shadow-inner"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className={`px-8 py-2 font-display font-bold text-sm tracking-wider uppercase transition-all border ${
                isPlato 
                  ? 'bg-plato/10 text-plato border-plato/30 hover:bg-plato/20' 
                  : 'bg-nietzsche/10 text-nietzsche border-nietzsche/30 hover:bg-nietzsche/20'
              }`}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};