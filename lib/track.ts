type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/**
 * Push a single conversion event to the GTM dataLayer, if GTM is installed.
 * Call once per successful submission only, to avoid duplicate conversions.
 */
export function track(event: "generate_lead" | "newsletter_signup", params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  if (!Array.isArray(w.dataLayer)) return;
  w.dataLayer.push({ event, ...params });
}
