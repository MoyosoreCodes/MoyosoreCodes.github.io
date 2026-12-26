"use client";

import { useState } from "react";
import { DEPLOYMENT_SHAPES, ROLES } from "@/data/architecture";

export default function ProcessRoles() {
  const [selected, setSelected] = useState("production");
  const shape = DEPLOYMENT_SHAPES.find((s) => s.id === selected) ?? DEPLOYMENT_SHAPES[0];

  return (
    <div className="demo">
      <div className="roles-head">
        <p>
          <span className="node-title">one codebase, one image</span>
          <span className="node-sub">PROCESS_ROLES decides what each process starts</span>
        </p>
        <div className="flex gap-2" role="group" aria-label="Deployment shape">
          {DEPLOYMENT_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              className="demo-button"
              aria-pressed={s.id === selected}
              onClick={() => setSelected(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <ul key={shape.id} className="roles-grid">
        {shape.processes.map((roles, i) => (
          <li key={roles.join()} className="node" style={{ "--i": i } as React.CSSProperties}>
            <span className="node-sub">process {i + 1}</span>
            <span className="roles-env">{roles.join(",")}</span>
            <ul>
              {ROLES.map(({ role, does }) => {
                const on = roles.includes(role);
                return (
                  <li key={role} className="role" data-on={on || undefined}>
                    <span>{role}</span>
                    <span>{on ? does : "off"}</span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>

      <p className="demo-status" role="status">{shape.note}</p>
    </div>
  );
}
