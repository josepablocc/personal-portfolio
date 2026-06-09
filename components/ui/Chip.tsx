import type { LucideIcon } from "lucide-react";

/** STYLE.md §6 — icon chip (squircle with warm glow). */
export function IconChip({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid h-14 w-14 place-items-center rounded-chip bg-emerald text-cream shadow-glow-green">
      <Icon className="h-7 w-7" strokeWidth={2} />
    </span>
  );
}

/** Small pill used for tech-stack tags. */
export function TechChip({ label }: { label: string }) {
  return (
    <span className="rounded-chip border border-border bg-panel-2 px-3 py-1 font-mono text-[0.78rem] text-muted">
      {label}
    </span>
  );
}
