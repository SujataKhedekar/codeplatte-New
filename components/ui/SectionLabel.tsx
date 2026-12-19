import type { InkName } from "@/lib/site";

/** Mono index label, e.g. "CP—02 / Services". */
export function SectionLabel({ index, children, ink = "signal", className = "" }: { index: string; children: React.ReactNode; ink?: InkName; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      <span className="chip" style={{ ["--chip" as string]: `var(--color-${ink})` }} aria-hidden="true" />
      <span className="shrink-0 whitespace-nowrap">{index}</span>
      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}
