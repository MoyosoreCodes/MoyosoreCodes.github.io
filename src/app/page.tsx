import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { LEARNING } from "@/data/learning";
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
      <span className="text-xs text-[var(--muted-foreground)]">{p.year}</span>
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

      <section id="work" className="reveal" style={{ "--i": 2 } as React.CSSProperties}>
        <Prompt cmd="ls work/" />
        <div>
          {work.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section id="side-projects" className="reveal" style={{ "--i": 3 } as React.CSSProperties}>
        <Prompt cmd="ls side-projects/" />
        <div>
          {side.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section id="learning" className="reveal" style={{ "--i": 4 } as React.CSSProperties}>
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

      <section id="skills" className="reveal" style={{ "--i": 5 } as React.CSSProperties}>
        <Prompt cmd="cat skills.json" />
        <div>
          {SKILL_CATEGORIES.map((c) => (
            <div key={c.label} className="log-row">
              <span className="text-xs text-[var(--muted-foreground)]">{c.label.toLowerCase()}</span>
              <span>
                {c.skills.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </span>
              <span />
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="reveal" style={{ "--i": 6 } as React.CSSProperties}>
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
