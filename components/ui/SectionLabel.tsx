import type { InkName } from "@/lib/site";

/** Quiet section eyebrow: one ink dot and a plain label. */
export function SectionLabel({ children, ink = "signal", className = "" }: { children: React.ReactNode; ink?: InkName; className?: string }) {
  return (
    <p className={`label flex items-center gap-2.5 ${className}`}>
      <span className="chip" style={{ ["--chip" as string]: `var(--color-${ink})` }} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
