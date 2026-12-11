export interface NavLink {
  label: string;
  href: string;
}

export interface PhilosophyCard {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  company: string;
  description: string;
}

export interface Certification {
  title: string;
  institution: string;
  year: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  year: string;
  description: string;
  imagePlaceholder: string;
  tags: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  projectLocation: string;
  establishmentType: string;
  objectives: string;
  budget: string;
  message: string;
}

export interface DifferentialValue {
  number: string;
  label: string;
  description: string;
}
