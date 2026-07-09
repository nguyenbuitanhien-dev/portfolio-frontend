export interface Profile {
  id?: string;
  fullName: string;
  title: string;
  phone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  location: string;
  objective: string;
  avatarUrl: string;
}

export interface Education {
  id?: string;
  schoolName: string;
  major: string;
  startDate: string; // ISO date format: YYYY-MM-DD
  endDate: string;   // ISO date format: YYYY-MM-DD
  gpa: number;
  gpaScale: number;
}

export type SkillCategory = 'LANGUAGE' | 'FRONTEND' | 'BACKEND' | 'DATABASE_TOOLS' | 'OTHER';

export interface Skill {
  id?: string;
  name: string;
  category: SkillCategory;
  sortOrder: number;
}

export interface Project {
  id?: string;
  name: string;
  role: string;
  startDate: string; // ISO date format
  endDate: string;   // ISO date format
  description: string;
  highlights: string[];
  techStack: string[];
  projectUrl: string;
  githubUrl: string;
  sortOrder: number;
  views?: number;
}

export interface Award {
  id?: string;
  title: string;
  organization: string;
  description: string;
  date: string; // ISO date format
}

export interface User {
  id?: string;
  username: string;
  password?: string;
  role: string;
}

export type SocialPlatform = 'GITHUB' | 'LINKEDIN' | 'FACEBOOK' | 'INSTAGRAM' | 'YOUTUBE' | 'TWITTER' | 'OTHER';

export interface SocialLink {
  id?: string;
  platform: SocialPlatform;
  url: string;
  icon?: string;
  sortOrder: number;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;
  isRead: boolean;
}
