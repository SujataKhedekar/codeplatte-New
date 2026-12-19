import type { ElementType, ReactNode } from "react";

/**
 * Headline whose lines rise from masks. Pass each line as an array item.
 * `onView` waits until scrolled into view (handled by RevealObserver).
 */
export function Rise({
  as: Tag = "h2",
  lines,
  className = "",
  onView = true,
  baseDelay,
  id,
}: {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  onView?: boolean;
  baseDelay?: number;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={`rise ${onView ? "on-view" : ""} ${className}`}
      style={baseDelay !== undefined ? ({ ["--base-delay" as string]: `${baseDelay}ms` } as React.CSSProperties) : undefined}
    >
      {lines.map((line, i) => (
        <span key={i} className="line-mask" style={{ ["--i" as string]: i } as React.CSSProperties}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
