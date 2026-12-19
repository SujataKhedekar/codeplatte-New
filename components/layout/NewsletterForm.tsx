"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/track";

type Status = "idle" | "sending" | "done" | "error";

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("done");
      track("newsletter_signup", { form_id: "footer_newsletter" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate={false}>
      <label htmlFor="nl-email" className="label mb-4 block text-paper/60">
        Subscribe to our insights
      </label>
      <div className="flex items-center gap-3 border-b border-paper/25 pb-2 focus-within:border-paper">
        <input
          id="nl-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your email"
          className="min-w-0 flex-1 bg-transparent py-2 text-xl tracking-tight text-paper outline-none placeholder:text-paper/35"
        />
        {/* Honeypot: hidden from people, tempting for bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={status === "sending"}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ink transition-colors duration-300 hover:bg-volt disabled:opacity-50"
          aria-label="Subscribe"
        >
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-3 min-h-6 text-sm text-paper/60" role="status" aria-live="polite">
        {status === "done" && "Done! Thanks for subscribing."}
        {status === "error" && "Ooops! Something went wrong. Please try again later."}
        {(status === "idle" || status === "sending") && "Occasional notes on design, development and what we are building. No spam."}
      </p>
    </form>
  );
}
