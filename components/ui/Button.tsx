import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  onDark?: boolean;
  className?: string;
};

/** Primary pill CTA with an ink-fill hover. */
export function Button({ href, children, onDark, className = "" }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = `btn-ink ${onDark ? "on-dark" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
    </>
  );
  return external ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
