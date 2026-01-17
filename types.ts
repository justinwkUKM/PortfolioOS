
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  highlights?: string[];
}

export interface Project {
  id: string;
  title: string;
  abstract: string;
  stack: string[];
  url?: string;
  details: {
    problem: string;
    solution: string;
    outcome: string;
  };
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[]; // Level 1-100
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  published: string;
  summary: string;
  link: string;
}
