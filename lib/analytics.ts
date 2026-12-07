import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined" || !key) return;

  posthog.init(key, {
    api_host: "/ingest",
    ui_host: host,
    capture_pageview: false,
    person_profiles: "identified_only",
  });
  initialized = true;
}

export function track(event: string, properties: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !key) return;
  initAnalytics();
  posthog.capture(event, properties);
}
