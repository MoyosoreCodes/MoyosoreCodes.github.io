export type Role = "api" | "worker" | "realtime";

export const ROLES: { role: Role; does: string }[] = [
  { role: "api", does: "serves the routes" },
  { role: "worker", does: "runs the jobs" },
  { role: "realtime", does: "holds the sockets" },
];

export interface DeploymentShape {
  id: string;
  label: string;
  note: string;
  processes: Role[][];
}

export const DEPLOYMENT_SHAPES: DeploymentShape[] = [
  {
    id: "local",
    label: "Local",
    note: "One process does everything, so the whole system starts with one command.",
    processes: [["api", "worker", "realtime"]],
  },
  {
    id: "production",
    label: "Production",
    note: "Background work gets its own deployment, so a slow job never holds up a request.",
    processes: [["api", "realtime"], ["worker"]],
  },
  {
    id: "scaled",
    label: "Scaled",
    note: "Each role scales on its own. Still one repository, one image and one release.",
    processes: [["api"], ["worker"], ["realtime"]],
  },
];

export const CODE_LAYOUT = `src/
  main.ts          starts the chosen roles
  core/            http, data, events
  modules/
    <feature>/
      index.ts     the public API
      endpoints/   one file per route
      services/    one use case per file
      entities/    tables and mapping
      errors.ts
      events.ts    published and consumed`;

export const ARCHITECTURE_RULES: { rule: string; detail: string }[] = [
  {
    rule: "Start with one service",
    detail: "Clear module boundaries come first, so a part can be split out later if it needs to be.",
  },
  {
    rule: "Modules meet at the front door",
    detail: "A module imports another module's public index, never its internals. Core never imports a module.",
  },
  {
    rule: "Adding a file registers it",
    detail: "Endpoints are found at startup, so there is no route table to edit.",
  },
  {
    rule: "Requests write, workers deliver",
    detail: "The API saves the change and its event in one transaction. A worker sends the mail or push.",
  },
  {
    rule: "One log line per request",
    detail: "It carries the route, the timing of each step and the error, all under one request ID.",
  },
];
