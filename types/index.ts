// Project type
export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
}

// Education type
export interface Education {
  degree: string;
  institution: string;
  duration: string;
  description: string;
  grade: string;
}

// Skill type
export interface Skill {
  name: string;
  level: number;
  category: 'language' | 'framework' | 'tool' | 'database';
}

// Experience type
export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
  skills: string[];
}

// Contact method type
export interface ContactMethod {
  icon: React.ReactNode;
  title: string;
  value: string;
  href: string;
}

// Theme type
export type Theme = 'dark' | 'light' | 'system';

// Social link type
export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}

// Navigation link type
export interface NavLink {
  name: string;
  href: string;
  icon?: React.ReactNode;
}
