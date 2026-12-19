import type { ReactNode } from "react";

/**
 * Statement paragraph. It used to scrub word-by-word with the scroll, which
 * left the brand statement half-grey while fully on screen. It now reveals
 * once, quickly, and is always fully legible.
 * (Name kept so existing imports keep working.)
 */
export function ScrubText({ children, className = "", as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "h2" }) {
  return (
    <Tag className={className} data-reveal>
      {children}
    </Tag>
  );
}

/** Plain words; kept for API compatibility with earlier markup. */
export function Words({ text }: { text: string; className?: string }) {
  return <>{text} </>;
}
