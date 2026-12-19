"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { inks, services, site } from "@/lib/site";
import { track } from "@/lib/track";

type Status = "idle" | "sending" | "done" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // Quick-start links (e.g. /contact?interest=Web%20%26%20Technology) pre-tick an interest.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).getAll("interest");
    if (!wanted.length || !formRef.current) return;
    formRef.current.querySelectorAll<HTMLInputElement>('input[name="interests"]').forEach((input) => {
      if (wanted.includes(input.value)) input.checked = true;
    });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      ...Object.fromEntries([...fd.entries()].filter(([k]) => k !== "interests")),
      interests: fd.getAll("interests"),
    };
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("done");
      track("generate_lead", { form_id: "contact_form" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex min-h-[28rem] flex-col justify-center" role="status" aria-live="polite">
        <p className="label mb-6 flex items-center gap-2">
          <span className="chip" style={{ ["--chip" as string]: inks.volt.hex } as React.CSSProperties} aria-hidden="true" /> Message received
        </p>
        <p className="font-display text-huge">
          Done! <span className="font-accent text-signal-deep">Thank you.</span>
        </p>
        <p className="text-lead mt-6 max-w-lg">Thanks for your message. We&rsquo;ll get back as soon as possible.</p>
        <button type="button" onClick={() => setStatus("idle")} className="label link-u mt-10 self-start py-1">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form id="contact-form" ref={formRef} onSubmit={onSubmit} className="grid gap-8" aria-describedby="form-note">
      <fieldset>
        <legend className="label mb-4 text-mute">I&rsquo;m interested in</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <label key={s.slug} className="pick" style={{ ["--chip" as string]: inks[s.ink].hex } as React.CSSProperties}>
              <input type="checkbox" name="interests" value={s.name} />
              <span>{s.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="field">
          <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder=" " maxLength={120} />
          <label htmlFor="cf-name">Your name*</label>
        </div>
        <div className="field">
          <input id="cf-company" name="company" type="text" autoComplete="organization" placeholder=" " maxLength={160} />
          <label htmlFor="cf-company">Company name</label>
        </div>
        <div className="field">
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder=" " maxLength={254} />
          <label htmlFor="cf-email">Email*</label>
        </div>
        <div className="field">
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder=" " maxLength={40} />
          <label htmlFor="cf-phone">Phone</label>
        </div>
      </div>
      <div className="field">
        <textarea id="cf-message" name="message" required placeholder=" " rows={4} maxLength={5000} />
        <label htmlFor="cf-message">A few words about your project*</label>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-mute">
          Fields marked * are required. We use your details only to reply. See our{" "}
          <a href="/privacy-policy" className="inline-block py-1 underline underline-offset-2">
            privacy policy
          </a>
          .
        </p>
        <button type="submit" className="btn-ink shrink-0 disabled:opacity-60" disabled={status === "sending"}>
          <span>{status === "sending" ? "Sending…" : "Submit"}</span>
          <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
        </button>
      </div>
      <p role="alert" aria-live="assertive" className="min-h-6 font-medium text-signal-deep">
        {status === "error" && (
          <>
            Ooops! Something went wrong. Please try again, or email us at{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
