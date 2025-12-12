export enum Screen {
  LOGIN = 'LOGIN',
  AI_GUIDE = 'AI_GUIDE',
  TIMELINE = 'TIMELINE',
  ALUMNI = 'ALUMNI',
  SPIRIT = 'SPIRIT'
}

export interface User {
  username: string;
  name: string;
  role: 'student' | 'alumni' | 'teacher';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isThinking?: boolean;
}

export interface HistoryEvent {
  year: number;
  title: string;
  description: string;
  image?: string;
  category: 'reform' | 'building' | 'people' | 'honor';
}

export interface Alumni {
  id: string;
  name: string;
  graduationYear: number;
  industry: string;
  achievement: string;
}
