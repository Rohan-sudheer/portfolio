export interface ProjectLinks {
  github?: string;
  demo?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  links: ProjectLinks;
  featured: boolean;
  image?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  description: string;
  type: "position" | "patent";
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
  honeypot: string;
}
