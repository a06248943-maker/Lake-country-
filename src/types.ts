export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  icon: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readTime: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  sector: 'Commercial' | 'Industrial' | 'Specialty';
  location: string;
  stats: string;
  image: string;
}
