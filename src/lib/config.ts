/**
 * Central configuration for the Exomaze public website.
 *
 * Every external destination is opt-in through an environment variable. When a value is
 * missing the feature is hidden or shown as unavailable — there are no placeholder URLs.
 *
 *  VITE_PENNYX_APP_URL          Customer application (not launched; leave unset until it is).
 *  VITE_PENNYX_CONTACT_ENDPOINT Public enquiry endpoint that accepts POST JSON
 *                               { name, email, message }. No such endpoint exists yet.
 */
const env = import.meta.env;

function readUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return /^https:\/\//.test(trimmed) ? trimmed.replace(/\/+$/, "") : null;
}

/** Customer application URL, or null when not configured. */
export const APP_URL: string | null = readUrl(env["VITE_PENNYX_APP_URL"]);

/** Public contact-form endpoint, or null when not configured. */
export const CONTACT_ENDPOINT: string | null = readUrl(
  env["VITE_PENNYX_CONTACT_ENDPOINT"],
);

/** Canonical origin of the public website. */
export const SITE_URL = "https://exomaze.in";
