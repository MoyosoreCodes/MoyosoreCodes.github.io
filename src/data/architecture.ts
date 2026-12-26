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

export const PRINCIPLES: { title: string; detail: string }[] = [
  {
    title: "Start simple, split later",
    detail: "Begin with one well-organised service. Separate a part only when it has a reason to stand alone.",
  },
  {
    title: "Keep boundaries strict",
    detail: "Each part owns its data and rules, and the rest of the system uses it through a small interface.",
  },
  {
    title: "Plan for failure",
    detail: "Assume every dependency will go down. Work already accepted is kept, retried and never doubled.",
  },
  {
    title: "Make it visible",
    detail: "Any request can be traced from start to finish, so problems are found from evidence.",
  },
];
