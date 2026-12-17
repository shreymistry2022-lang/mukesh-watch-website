"use client";

type TrackEventName =
  | "phone_click"
  | "whatsapp_click"
  | "directions_click"
  | "contact_form_submit";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: TrackEventName,
  params?: Record<string, string>
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params || {});
  }
}
