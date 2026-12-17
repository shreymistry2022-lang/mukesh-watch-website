import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { getShopSettings } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { TrackedAnchor } from "@/components/TrackedLink";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Contact Mukesh Watch | Watch Repair in Gotri, Vadodara",
  description:
    "Visit Mukesh Watch at Shop No.-5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri, Vadodara. Call or WhatsApp +91 9574563880.",
  path: "/contact/",
});

export default async function ContactPage() {
  const settings = await getShopSettings();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact/" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Gotri, Vadodara</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Visit Mukesh Watch in Vadodara.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Bring your mechanical or analog wristwatch to our Gotri shop, call
            us directly, or send an enquiry below.
          </p>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Shop Details */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-7 shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-8">
              <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
                {SITE_CONFIG.name}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-[#D92D20] uppercase">
                {SITE_CONFIG.category}
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#0F1012]"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-relaxed text-[#6B7280]">
                    <p className="font-semibold text-[#0F1012]">
                      {SITE_CONFIG.address.line1}
                    </p>
                    <p>{SITE_CONFIG.address.line2}</p>
                    <p>{SITE_CONFIG.address.line3}</p>
                  </address>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#0F1012]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs text-[#6B7280]">Phone: </span>
                    <TrackedAnchor
                      href={SITE_CONFIG.phoneHref}
                      eventName="phone_click"
                      eventLocation="contact_details"
                      className="font-semibold text-[#0F1012] underline decoration-[#D92D20]/50 underline-offset-4 hover:text-[#D92D20]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </TrackedAnchor>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs text-[#6B7280]">WhatsApp: </span>
                    <TrackedAnchor
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="whatsapp_click"
                      eventLocation="contact_details"
                      className="font-semibold text-[#0F1012] underline decoration-[#25D366]/60 underline-offset-4 hover:text-[#25D366]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </TrackedAnchor>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#E5E7EB] pt-4">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F1012]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#0F1012] uppercase">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                      {settings.openingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                <TrackedAnchor
                  href={SITE_CONFIG.phoneHref}
                  eventName="phone_click"
                  eventLocation="contact_buttons"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </TrackedAnchor>
                <TrackedAnchor
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventLocation="contact_buttons"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </TrackedAnchor>
                <TrackedAnchor
                  href={SITE_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="directions_click"
                  eventLocation="contact_buttons"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-5 py-3 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-all hover:-translate-y-0.5 hover:border-[#0F1012]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D92D20]" aria-hidden="true" />
                  <span>Get Directions</span>
                </TrackedAnchor>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={100} className="rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-7 shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-9 lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
              Send an Enquiry
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Share your watch type and issue below, or send directly via
              WhatsApp.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="border-t border-[#E5E7EB] bg-[#F5F6F8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-[#0F1012]">
            Find Us on Google Maps
          </h2>
          <div className="mt-5 h-[380px] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
            <iframe
              title="Mukesh Watch — Gotri, Vadodara Map"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
