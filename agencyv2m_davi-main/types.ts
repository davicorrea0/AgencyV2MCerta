import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features?: string[];
}

export interface Phase {
  number: string;
  formula: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  category: string;
  year: string;
  role: string[];
  metrics: { label: string; value: string; description?: string }[];
  image: string;
  description: string;
  challenge: string;
  solution: string;
  tags: string[];
  accent: string;
  gallery: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}