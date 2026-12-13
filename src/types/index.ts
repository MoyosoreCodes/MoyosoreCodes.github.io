export type ProjectStatus = "shipped" | "wip" | "professional";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string; // full write-up for detail page (plain text, paragraphs separated by \n\n)
  status: ProjectStatus;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  decisions?: string[]; // key engineering decisions, shown on detail page
  architecture?: string; // Mermaid diagram syntax
  year: string;
  employer?: string;
}

export interface SkillCategory {
  label: string;
  skills: string[];
}
