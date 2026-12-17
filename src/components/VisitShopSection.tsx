"use client";

import { MapPin, Phone, Navigation, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { Reveal } from "./Reveal";

interface VisitShopSectionProps {
  openingHours?: string;
}

export function VisitShopSection({ openingHours }: VisitShopSectionProps) {
  return (
    <section className="border-t border-[#E5E7EB] bg-[#F5F6F8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
                Visit Our Shop
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
                {SITE_CONFIG.name}
              </h2>

              <div className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-[#6B7280]">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#0F1012]"
                  aria-hidden="true"
                />
                <address className="not-italic">
                  <p className="font-semibold text-[#0F1012]">
                    {SITE_CONFIG.address.line1}
                  </p>
                  <p>{SITE_CONFIG.address.line2}</p>
                  <p>{SITE_CONFIG.address.line3}</p>
                </address>
              </div>

              <div className="mt-5 flex items-center gap-3 text-sm text-[#0F1012]">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#0F1012]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackEvent("phone_click", { location: "visit_shop" })
                  }
                  className="font-semibold underline decoration-[#D92D20]/50 underline-offset-4 hover:text-[#D92D20]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              {openingHours && (
                <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-xs leading-relaxed text-[#6B7280]">
                  <span className="block font-semibold tracking-wider text-[#0F1012] uppercase">
                    Shop Timings
                  </span>
                  <span className="mt-1 block">{openingHours}</span>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("directions_click", { location: "visit_shop" })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272A]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() =>
                  trackEvent("phone_click", { location: "visit_shop_cta" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-5 py-3 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F1012]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "visit_shop_cta" })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-h-[320px] overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_12px_36px_rgba(15,16,18,0.05)] lg:col-span-7">
            <iframe
              title="Mukesh Watch Location Map — Gotri, Vadodara"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
