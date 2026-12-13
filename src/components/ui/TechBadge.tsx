import { cn } from "@/lib/utils";

export default function TechBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block font-mono text-[0.6rem] tracking-widest px-2 py-0.5 rounded uppercase",
        "bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border-solid)]",
        className
      )}
    >
      {label}
    </span>
  );
}
