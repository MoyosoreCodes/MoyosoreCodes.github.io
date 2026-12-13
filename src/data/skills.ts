import { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: "Backend",
    skills: ["TypeScript", "Node.js", "NestJS", "Express", "C#", ".NET 8", "ASP.NET Core", "GraphQL", "Socket.IO", "Go (learning)"],
  },
  {
    label: "Data & Messaging",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "BullMQ", "RabbitMQ", "NATS JetStream", "Hangfire"],
  },
  {
    label: "Architecture",
    skills: ["Modular monoliths", "Microservices", "Event-driven", "CQRS", "Transactional outbox", "Idempotency", "Multi-tenancy", "Double-entry ledgers"],
  },
  {
    label: "Frontend & Mobile",
    skills: ["React", "Next.js", "React Native (Expo)", "Vue 3", "Nuxt", "Tailwind CSS", "TanStack Query"],
  },
  {
    label: "Delivery",
    skills: ["Docker", "GitHub Actions", "AWS", "Google Cloud", "Helm deploys", "Playwright", "Jest", "Vitest", "Terraform (learning)"],
  },
];
