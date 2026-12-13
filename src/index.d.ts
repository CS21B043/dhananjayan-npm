export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Profile {
  id: string;
  name: string;
  headline: string;
  summary: string;
  location: string;
  education: Education;
  links: Record<string, string>;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  place: string;
  /** "YYYY" or "YYYY-MM" */
  start: string;
  /** null while current */
  end: string | null;
  summary: string;
  highlights: string[];
}

export interface Project {
  id: string;
  name: string;
  context: string;
  summary: string;
  technologies: string[];
  featured: boolean;
  url: string | null;
  caseStudy: string;
  demo: string | null;
}

export interface Writing {
  id: string;
  title: string;
  date: string;
  lens: string;
  summary: string;
  url: string;
  source: string;
  /** full text, when the piece lives in the package */
  body?: string;
}

export const profile: { summary(): Profile };
export const experience: { all(): Experience[]; current(): Experience; get(id: string): Experience | null };
export const projects: { all(): Project[]; featured(): Project[]; get(id: string): Project | null };
export const writing: { list(): Writing[]; read(id: string): Writing | null };
export const linkedin: { name: string; headline: string; location: string; skills: string[]; profileUrl: string; avatar: string; about: string };
