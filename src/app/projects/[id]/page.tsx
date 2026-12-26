import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import Container from "@/components/layout/Container";
import StatusBadge from "@/components/ui/StatusBadge";
import ProjectGlyph from "@/components/ui/ProjectGlyph";
import TechBadge from "@/components/ui/TechBadge";
import MermaidDiagram from "@/components/ui/MermaidDiagram";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = PROJECTS.find((p) => p.id === params.id);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
  };
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = PROJECTS.find((p) => p.id === params.id);
  if (!project) notFound();

  const {
    name, tagline, description, longDescription, status,
    stack, liveUrl, githubUrl, highlights, decisions,
    architecture, year, employer,
  } = project;

  const paragraphs = longDescription?.split("\n\n") ?? [];

  return (
    <main className="min-h-screen pt-14 pb-24">
      <Container>
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-mono text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to work
        </Link>

        {/* Header */}
        <div className="mb-14 border-b border-[var(--border-solid)] pb-10">
          <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
            <StatusBadge status={status} />
            <span className="meta-label">{employer ? `${employer} · ` : ""}{year}</span>
          </div>
          <ProjectGlyph id={project.id} className="glyph-lg mb-5" />
          <h1 className="font-sans text-3xl sm:text-4xl font-medium tracking-tight text-[var(--foreground)] mb-3">
            {name}
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mb-6">
            {tagline}
          </p>

          {/* Links */}
          <div className="flex items-center gap-5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] text-[var(--background)] px-4 py-2 text-xs font-semibold font-mono tracking-wider uppercase hover:bg-[var(--accent-dim)] transition-colors"
              >
                Live site <ArrowUpRight size={12} />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors"
              >
                <ExternalLink size={14} />
                Source
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-14">
            {/* Overview */}
            {paragraphs.length > 0 && (
              <section>
                <p className="meta-label mb-5">Overview</p>
                <div className="space-y-4">
                  {paragraphs.map((para, i) => (
                    <p key={i} className="text-[var(--muted-foreground)] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Architecture diagram */}
            {architecture && (
              <section>
                <p className="meta-label mb-5">Architecture</p>
                <div className="rounded-xl border border-[var(--border-solid)] bg-[var(--bg-surface)] p-6 overflow-x-auto">
                  <MermaidDiagram chart={architecture} />
                </div>
              </section>
            )}

            {/* Key highlights */}
            <section>
              <p className="meta-label mb-5">Highlights</p>
              <ul className="space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[var(--muted-foreground)]">
                    <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            {/* Engineering decisions */}
            {decisions && decisions.length > 0 && (
              <section>
                <p className="meta-label mb-5">Engineering decisions</p>
                <ul className="space-y-3">
                  {decisions.map((d) => (
                    <li key={d} className="flex gap-3 text-[var(--muted-foreground)]">
                      <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent)]/50" />
                      {d}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Short description */}
            <div>
              <p className="meta-label mb-3">Summary</p>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{description}</p>
            </div>

            {/* Stack */}
            <div>
              <p className="meta-label mb-3">Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {stack.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
