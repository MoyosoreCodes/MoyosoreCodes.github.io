"use client";

import { useState } from "react";
import Link from "next/link";
import type { SkillGroup } from "@/lib/evidence";

const RESULTS_ID = "skill-results";

export default function SkillExplorer({ groups, initial }: { groups: SkillGroup[]; initial: string }) {
  const [selected, setSelected] = useState(initial);
  const projects = groups.flatMap((g) => g.skills).find((s) => s.skill === selected)?.projects ?? [];

  return (
    <div>
      {groups.map((g) => (
        <div key={g.label} className="log-row">
          <span className="text-xs text-[var(--muted-foreground)]">{g.label.toLowerCase()}</span>
          <span>
            {g.skills.map(({ skill, projects: used }) =>
              used.length === 0 ? (
                <span key={skill} className="chip">{skill}</span>
              ) : (
                <button
                  key={skill}
                  type="button"
                  className="chip chip-button"
                  aria-pressed={skill === selected}
                  aria-controls={RESULTS_ID}
                  aria-label={`${skill}, used in ${used.length} ${used.length === 1 ? "project" : "projects"}`}
                  onClick={() => setSelected(skill)}
                >
                  {skill}
                  <span className="tally" aria-hidden>
                    {used.map((p) => <i key={p.id} />)}
                  </span>
                </button>
              )
            )}
          </span>
          <span />
        </div>
      ))}

      <div id={RESULTS_ID} className="grep" aria-live="polite">
        <p className="prompt">
          ~/moyosore <b>$</b> grep -rl &quot;{selected}&quot; projects/
        </p>
        <ul key={selected}>
          {projects.map((p, i) => (
            <li key={p.id} style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/projects/${p.id}`}>
                <span className="grep-name">{p.name}</span>
                <span className="text-[var(--muted-foreground)]">{p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-xs text-[var(--muted-foreground)]">
        One mark per project on this site. Pick a skill to list them.
      </p>
    </div>
  );
}
