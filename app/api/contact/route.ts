import { clean, isEmail, readJson, sendMail } from "@/lib/mail";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return Response.json({ ok: false, error: "invalid_request" }, { status: 400 });

  // Honeypot: real visitors never fill this in.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 5000);
  const interests = (Array.isArray(body.interests) ? body.interests : typeof body.interests === "string" ? [body.interests] : [])
    .map((i) => clean(i, 60))
    .filter(Boolean)
    .slice(0, 8);

  if (!name || !isEmail(email) || !message) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 422 });
  }

  const details = [
    `Name: ${name}`,
    company ? `Company: ${company}` : null,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    interests.length ? `Interested in: ${interests.join(", ")}` : null,
  ].filter(Boolean);
  const text = `${details.join("\n")}\n\n${message}`;

  const result = await sendMail({ subject: `New enquiry from ${name}${company ? ` (${company})` : ""}`, text, replyTo: email });
  if (!result.ok) return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
