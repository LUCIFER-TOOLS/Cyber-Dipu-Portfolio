export type ProjectCategory = 'all' | 'full-stack' | 'ai-systems' | 'cloud-infra' | 'ui-ux';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  overview: string;
  challenge: string;
  architecture: string[];
  solution: string;
  impactMetrics: { label: string; value: string; detail: string }[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'full-stack' | 'ai-systems' | 'cloud-infra' | 'ui-ux';
  featured: boolean;
  tags: string[];
  metrics: ProjectMetric[];
  thumbnailUrl: string;
  bannerGradient: string;
  accentColor: string;
  githubUrl: string;
  liveUrl: string;
  stars?: number;
  caseStudy: CaseStudy;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  experience: string;
  highlight?: boolean;
  iconName?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
  badge?: string;
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  honors?: string;
  gpa?: string;
  details: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
  badgeColor?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectRef?: string;
  relationship: string;
}

export interface CorePhilosophy {
  icon: string;
  title: string;
  description: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  budget?: string;
  message: string;
}
