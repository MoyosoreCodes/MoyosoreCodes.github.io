import { cn } from "@/lib/utils";
import { ProjectStatus } from "@/types";

const CONFIG: Record<ProjectStatus, { label: string; color: string; dot: string }> = {
  shipped: {
    label: "Shipped",
    color: "text-green-400 bg-green-400/10 border-green-400/20",
    dot: "bg-green-400",
  },
  wip: {
    label: "In Progress",
    color: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    dot: "bg-amber-400",
  },
  professional: {
    label: "Professional",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    dot: "bg-blue-400",
  },
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, color, dot } = CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6rem] tracking-widest uppercase",
        color
      )}
    >
      <span className={cn("h-1.5 w-1.5 flex-shrink-0 rounded-full", dot)} />
      {label}
    </span>
  );
}
