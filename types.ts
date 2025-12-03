export enum Philosopher {
  PLATO = 'Plato',
  NIETZSCHE = 'Nietzsche'
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  philosopher?: Philosopher;
  timestamp: number;
}

export interface PhilosophyCardProps {
  title: string;
  philosopher: string;
  concept: string;
  description: string;
  quote: string;
  theme: 'plato' | 'nietzsche';
}
