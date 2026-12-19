import { clean, isEmail, readJson, sendMail } from "@/lib/mail";

export async function POST(req: Request) {
  const body = await readJson(req, 2_000);
  if (!body) return Response.json({ ok: false, error: "invalid_request" }, { status: 400 });
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const email = clean(body.email, 254);
  if (!isEmail(email)) return Response.json({ ok: false, error: "invalid_email" }, { status: 422 });

  const result = await sendMail({ subject: "New newsletter subscriber", text: `Email: ${email}`, replyTo: email });
  if (!result.ok) return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
