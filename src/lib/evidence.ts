import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import type { Project } from "@/types";

export interface SkillEvidence {
  skill: string;
  projects: { id: string; name: string; year: string }[];
}

export interface SkillGroup {
  label: string;
  skills: SkillEvidence[];
}

/** Stack labels that count as a skill when they are not spelled the same way. */
const STACK_ALIASES: Record<string, string[]> = {
  "C#": ["C#/.NET"],
  GraphQL: ["Apollo GraphQL"],
  "Socket.IO": ["Socket.io"],
  "NATS JetStream": ["NATS"],
  React: ["React 19"],
  "React Native (Expo)": ["React Native"],
  Nuxt: ["Nuxt 3"],
  AWS: ["AWS S3"],
  "Google Cloud": ["Google Cloud Storage", "Google Cloud Secret Manager"],
};

/** Patterns are not listed in a stack, so look for them in the project write-up. */
const WRITE_UP_PATTERNS: Record<string, RegExp> = {
  "Modular monoliths": /one modular service/i,
  "Transactional outbox": /transactional outbox/i,
  Idempotency: /idempoten/i,
  "Multi-tenancy": /multi-tenant|tenant-scoped/i,
  "Double-entry ledgers": /double-entry/i,
};

function uses(project: Project, skill: string): boolean {
  const labels = [skill, ...(STACK_ALIASES[skill] ?? [])];
  if (project.stack.some((s) => labels.includes(s))) return true;

  const pattern = WRITE_UP_PATTERNS[skill];
  if (!pattern) return false;
  const { tagline, description, longDescription = "", highlights, decisions = [] } = project;
  return pattern.test([tagline, description, longDescription, ...highlights, ...decisions].join("\n"));
}

export const SKILL_GROUPS: SkillGroup[] = SKILL_CATEGORIES.map((c) => ({
  label: c.label,
  skills: c.skills.map((skill) => ({
    skill,
    projects: PROJECTS.filter((p) => uses(p, skill)).map(({ id, name, year }) => ({ id, name, year })),
  })),
}));
