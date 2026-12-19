"use client";

import { useState } from "react";
import { inks, inkOrder, type InkName } from "@/lib/site";

/**
 * The palette bars re-ink the giant wordmark: hover (desktop) or tap (touch)
 * a bar to dip the letters in that colour. Purely decorative, so it stays out
 * of the accessibility tree and the tab order.
 */
export function FooterSignature() {
  const [ink, setInk] = useState<InkName | null>(null);

  return (
    <div className="mt-20 md:mt-28" aria-hidden="true">
      <div className="mb-3 flex gap-1" onPointerLeave={(e) => e.pointerType === "mouse" && setInk(null)}>
        {inkOrder.map((k) => (
          <button
            key={k}
            type="button"
            tabIndex={-1}
            onPointerEnter={(e) => e.pointerType === "mouse" && setInk(k)}
            onClick={() => setInk((cur) => (cur === k ? null : k))}
            className="group flex-1 py-2 md:py-3"
          >
            <span
              className="block h-2 rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-active:scale-y-150 md:h-3"
              style={{ background: inks[k].hex, transform: ink === k ? "scaleY(1.8)" : undefined }}
            />
          </button>
        ))}
      </div>
      <p
        className="font-display select-none whitespace-nowrap text-center text-[22vw] leading-[0.8] transition-colors duration-500 md:text-[min(22.8vw,28rem)]"
        style={{ color: ink ? inks[ink].hex : "var(--color-paper)" }}
      >
        Code Palette
      </p>
    </div>
  );
}
