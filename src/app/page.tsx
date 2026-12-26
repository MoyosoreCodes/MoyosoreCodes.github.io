import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { LEARNING } from "@/data/learning";
import { ARCHITECTURE_RULES, CODE_LAYOUT } from "@/data/architecture";
import { SKILL_GROUPS } from "@/lib/evidence";
import OutboxDemo from "@/components/home/OutboxDemo";
import ProcessRoles from "@/components/home/ProcessRoles";
import SkillExplorer from "@/components/home/SkillExplorer";
import ProjectGlyph from "@/components/ui/ProjectGlyph";
import type { Project } from "@/types";

const work = PROJECTS.filter((p) => p.status === "professional");
const side = PROJECTS.filter((p) => p.status !== "professional");

const LINKS = [
  { label: "email", href: "mailto:moyosoreolaleye@gmail.com" },
  { label: "github", href: "https://github.com/MoyosoreCodes" },
  { label: "linkedin", href: "https://www.linkedin.com/in/moyosoreolaleye/" },
];

function Prompt({ cmd }: { cmd: string }) {
  return (
    <p className="prompt">
      ~/moyosore <b>$</b> {cmd}
    </p>
  );
}

function Row({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.id}`} className="log-row group">
      <span className="row-aside text-xs text-[var(--muted-foreground)]">
        {p.year}
        <ProjectGlyph id={p.id} />
      </span>
      <span>
        <span className="text-[var(--foreground)] font-medium">{p.name}</span>
        <span className="text-[var(--muted-foreground)]">: {p.tagline}</span>
        <span className="block text-xs text-[var(--muted-foreground)] mt-1">
          {p.employer ? `${p.employer} · ` : ""}
          {p.stack.slice(0, 6).join(" · ")}
        </span>
      </span>
      <span className="text-xs text-[var(--accent)]">read <span className="go">→</span></span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-20 space-y-16">
      <header className="reveal">
        <p className="prompt">
          ~/moyosore <b>$</b> <span className="typed">whoami</span>
          <span className="cursor" aria-hidden />
        </p>
        <h1 className="font-sans text-3xl sm:text-4xl font-medium tracking-tight text-[var(--foreground)]">
          <span className="name-mark">Moyosore Festus-Olaleye</span>
        </h1>
        <p className="mt-3 inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
          <span className="status-dot" aria-hidden /> open to new roles
        </p>
        <p className="mt-2 text-[var(--muted-foreground)]">
          software engineer · backend-focused, full-stack · typescript · c#/.net · lagos, remote
        </p>
        <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="text-[var(--accent)] hover:underline">
              {l.label} →
            </a>
          ))}
          <a href="#work" className="text-[var(--muted-foreground)] hover:text-[var(--accent)]">work</a>
          <a href="#side-projects" className="text-[var(--muted-foreground)] hover:text-[var(--accent)]">side projects</a>
          <a href="#architecture" className="text-[var(--muted-foreground)] hover:text-[var(--accent)]">architecture</a>
          <a href="#skills" className="text-[var(--muted-foreground)] hover:text-[var(--accent)]">skills</a>
        </nav>
      </header>

      <section id="about" className="reveal" style={{ "--i": 1 } as React.CSSProperties}>
        <Prompt cmd="cat about.md" />
        <div className="font-sans text-base leading-relaxed text-[var(--foreground)] space-y-4">
          <p>
            I design and build backend systems and the web and mobile products that sit on
            top of them. Most of my work has been in fintech and business platforms, where
            the software has to be correct, reliable and easy to change.
          </p>
          <p className="text-[var(--muted-foreground)]">
            I like systems that keep working when things go wrong, and I back that with
            tests and automated delivery. Based in Lagos, Nigeria, working remotely on UK
            and EU hours.
          </p>
        </div>
      </section>

      <section id="demo" className="reveal" style={{ "--i": 2 } as React.CSSProperties}>
        <Prompt cmd="./outbox --simulate" />
        <OutboxDemo />
        <p className="mt-3 text-xs text-[var(--muted-foreground)]">
          A simulation of the transactional outbox I built into the{" "}
          <Link href="/projects/wallet-ledger" className="text-[var(--accent)] hover:underline">wallet ledger</Link>{" "}
          and the{" "}
          <Link href="/projects/dotnet-service-template" className="text-[var(--accent)] hover:underline">
            .NET service template
          </Link>.
        </p>
      </section>

      <section id="work" className="reveal" style={{ "--i": 3 } as React.CSSProperties}>
        <Prompt cmd="ls work/" />
        <div>
          {work.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section id="side-projects" className="reveal" style={{ "--i": 4 } as React.CSSProperties}>
        <Prompt cmd="ls side-projects/" />
        <div>
          {side.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section id="architecture" className="reveal" style={{ "--i": 5 } as React.CSSProperties}>
        <Prompt cmd="cat architecture.md" />
        <p className="mb-5 font-sans text-base leading-relaxed text-[var(--foreground)]">
          How I structure a backend: one codebase that can run as the API, the worker or the
          realtime server. I used it to bring several services into one on the{" "}
          <Link href="/projects/school-operations-platform" className="text-[var(--accent)] hover:underline">
            school operations platform
          </Link>.
        </p>
        <ProcessRoles />
        <div className="guide">
          <pre tabIndex={0} aria-label="Folder layout">{CODE_LAYOUT}</pre>
          <ol>
            {ARCHITECTURE_RULES.map(({ rule, detail }) => (
              <li key={rule}>
                <span className="block font-medium text-[var(--foreground)]">{rule}</span>
                <span className="block text-xs text-[var(--muted-foreground)]">{detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="learning" className="reveal" style={{ "--i": 6 } as React.CSSProperties}>
        <Prompt cmd="cat learning.md" />
        <div>
          {LEARNING.map((l) => (
            <div key={l.topic} className="log-row">
              <span className="text-xs text-[var(--status-wip)]">ongoing</span>
              <span>
                <span className="text-[var(--foreground)] font-medium">{l.topic}</span>
                <span className="text-[var(--muted-foreground)]">: {l.detail}</span>
              </span>
              <span />
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="reveal" style={{ "--i": 7 } as React.CSSProperties}>
        <Prompt cmd="cat skills.json" />
        <SkillExplorer groups={SKILL_GROUPS} initial="PostgreSQL" />
      </section>

      <footer id="contact" className="reveal" style={{ "--i": 8 } as React.CSSProperties}>
        <Prompt cmd="contact --open-to-work" />
        <p className="font-sans text-base text-[var(--foreground)]">
          Open to backend and full-stack roles, remote or with relocation.{" "}
          <a href="mailto:moyosoreolaleye@gmail.com" className="text-[var(--accent)] hover:underline">
            moyosoreolaleye@gmail.com
          </a>
        </p>
        <p className="mt-8 text-xs text-[var(--muted-foreground)]">
          © {new Date().getFullYear()} Moyosore Festus-Olaleye
        </p>
      </footer>
    </main>
  );
}
