import Link from "next/link";
import { Check, MessageCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { getShopSettings } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SendWatchPhotoCta } from "@/components/SendWatchPhotoCta";
import { VisitShopSection } from "@/components/VisitShopSection";
import { TrackedAnchor } from "@/components/TrackedLink";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Watch Servicing in Vadodara | Mukesh Watch",
  description:
    "Watch servicing and wristwatch maintenance in Vadodara. Visit Mukesh Watch in Gotri for careful mechanical and analog watch care.",
  path: "/watch-servicing-vadodara/",
});

const SIGNS_NEEDING_SERVICE = [
  "The watch is gaining or losing noticeable time compared to normal.",
  "A manual or automatic watch stops earlier than expected.",
  "The crown feels stiff, gritty, or difficult to pull out and turn.",
  "Moisture, fogging, or dust specks appear under the crystal.",
  "The watch has been stored unused for a long period and feels sluggish.",
];

const CARE_TIPS = [
  "Wipe sweat and dust off the case and bracelet with a soft, dry cloth.",
  "Keep the crown pushed in or screwed down properly before daily wear.",
  "Avoid exposing wristwatches to steam, hot showers, or strong magnetic fields.",
  "Never force a stiff winding crown—bring it for inspection first.",
];

export default async function WatchServicingPage() {
  const settings = await getShopSettings();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Watch Servicing", path: "/watch-servicing-vadodara/" },
            ]}
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Preventive Care &amp; Maintenance</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Watch Servicing &amp; Maintenance in Vadodara
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Regular watch servicing in Vadodara helps keep a wristwatch clean,
            properly lubricated, and protected against avoidable wear. Visit
            Mukesh Watch in Gotri for wristwatch maintenance, mechanical watch
            servicing, and repair guidance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedAnchor
              href={SITE_CONFIG.phoneHref}
              eventName="phone_click"
              eventLocation="watch_servicing_page"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call to Enquire</span>
            </TrackedAnchor>
            <TrackedAnchor
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventLocation="watch_servicing_page"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </TrackedAnchor>
          </div>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
              Why Regular Servicing Is Important
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Even when a wristwatch continues to run, internal oils gradually
              dry out and dust can work its way past aging gaskets. Running a
              dry mechanical movement increases friction on pivots and gears.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Because every watch and wearing habit is different, servicing
              needs vary. Bringing your watch in for a bench check allows us to
              advise you honestly based on its actual condition.
            </p>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-[#0F1012]">
              Signs a Watch May Need Servicing
            </h3>
            <ul className="mt-4 space-y-3">
              {SIGNS_NEEDING_SERVICE.map((sign) => (
                <li
                  key={sign}
                  className="flex items-start gap-3 text-sm text-[#0F1012]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]"
                    aria-hidden="true"
                  />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-7 sm:p-9 lg:col-span-6">
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
              Everyday Wristwatch Care Tips
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Simple daily habits help protect your mechanical or analog
              wristwatches between servicing visits:
            </p>
            <ul className="mt-6 space-y-3.5">
              {CARE_TIPS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-sm text-[#0F1012]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-[#E5E7EB] pt-6">
              <p className="text-xs text-[#6B7280]">
                Want to read more about caring for your watch?
              </p>
              <Link
                href="/blog/why-regular-watch-servicing-is-important/"
                className="mt-3 inline-block rounded-full bg-[#0F1012] px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#27272A]"
              >
                Read Our Servicing Guide
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-[#F5F6F8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SendWatchPhotoCta />
        </div>
      </div>

      <VisitShopSection openingHours={settings.openingHours} />
    </>
  );
}
