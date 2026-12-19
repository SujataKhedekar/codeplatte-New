
/**
 * Delivers form submissions by email through Resend's HTTP API (no SDK).
 *
 * Env:
 *   RESEND_API_KEY      – required in production
 *   CONTACT_TO_EMAIL    – inbox that receives enquiries (default info@codepalette.co.in)
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "Code Palette <website@codepalette.co.in>"
 *
 * Without RESEND_API_KEY, development logs the message and reports success;
 * production reports failure so the visitor sees the email fallback.
 */
export async function sendMail({ subject, text, replyTo }: { subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "info@codepalette.co.in";
  const from = process.env.CONTACT_FROM_EMAIL || "Code Palette Website <onboarding@resend.dev>";

  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[mail:dev] ${subject}\n${text}`);
      return { ok: true as const };
    }
    console.error("[mail] RESEND_API_KEY is not set; message not delivered.");
    return { ok: false as const };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    console.error("[mail] delivery failed", res.status, await res.text().catch(() => ""));
    return { ok: false as const };
  }
  return { ok: true as const };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "";
}

export function isEmail(v: string) {
  return v.length <= 254 && EMAIL_RE.test(v);
}

/** Reads a JSON body with a size cap. Returns null if invalid. */
export async function readJson(req: Request, maxBytes = 20_000): Promise<Record<string, unknown> | null> {
  const len = Number(req.headers.get("content-length") || 0);
  if (len > maxBytes) return null;
  try {
    const text = await req.text();
    if (text.length > maxBytes) return null;
    const data = JSON.parse(text);
    return data && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}
