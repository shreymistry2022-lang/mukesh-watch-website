import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Phone, AlertCircle } from "lucide-react";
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
  title: "Watch Repair Vadodara | Watch Repair Shop in Gotri",
  description:
    "Searching for a watch repair shop near me in Gotri, Vadodara? Visit Mukesh Watch for wristwatch repair, mechanical watch repair, and servicing.",
  path: "/watch-repair-vadodara/",
});

const WATCH_TYPES = [
  "Manual-wind mechanical wristwatches",
  "Automatic mechanical wristwatches",
  "Analog quartz wristwatches",
  "Vintage and heirloom mechanical watches",
  "Dress, everyday, and steel-bracelet wristwatches",
];

const COMMON_PROBLEMS = [
  {
    title: "Watch Stopped or Running Erratically",
    detail:
      "Timekeeping drift, sudden stopping, or a watch that only runs briefly after winding.",
  },
  {
    title: "Crown, Stem & Winding Issues",
    detail:
      "Stiff winding, a loose or detached crown, or difficulty setting the time and date.",
  },
  {
    title: "Moisture & Condensation",
    detail:
      "Fogging under the crystal caused by aged gaskets or accidental water exposure.",
  },
  {
    title: "Crystal, Hands & Strap Attention",
    detail:
      "Displaced hands, scratched or damaged glass, and bracelet or strap adjustments.",
  },
];

const REPAIR_FAQS = [
  {
    q: "What types of watches do you repair?",
    a: "We repair mechanical (manual and automatic) and analog wristwatches. Please note that we do not offer digital watch repair.",
  },
  {
    q: "Do I need to visit the shop in Gotri?",
    a: "Yes, an accurate repair assessment requires inspecting your watch in person. However, you can send a photo via WhatsApp first to discuss your issue.",
  },
  {
    q: "Where is Mukesh Watch located?",
    a: "Shop No.-5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri, Vadodara, Gujarat - 390007.",
  },
];

export default async function WatchRepairPage() {
  const settings = await getShopSettings();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Watch Repair Vadodara", path: "/watch-repair-vadodara/" },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
                <span>Gotri, Vadodara</span>
              </div>
              <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
                Watch Repair in Vadodara – Visit Mukesh Watch in Gotri
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Searching for a reliable watch repair shop near me or wristwatch
                repair near Gotri? Mukesh Watch on Makrand Desai Road provides
                careful watch repair in Vadodara, with particular expertise in
                mechanical watches, watch servicing, and watch restoration.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs leading-relaxed text-[#4B5563] shadow-sm">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-[#0F1012]">
                    Important Note:
                  </strong>{" "}
                  Mukesh Watch repairs various types of wristwatches except
                  digital watches.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <TrackedAnchor
                  href={SITE_CONFIG.phoneHref}
                  eventName="phone_click"
                  eventLocation="watch_repair_page"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </TrackedAnchor>
                <TrackedAnchor
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventLocation="watch_repair_page"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </TrackedAnchor>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_18px_45px_rgba(15,16,18,0.08)]">
                <Image
                  src="/images/editorial/wristwatch-servicing-vadodara.jpg"
                  alt="Wristwatch repair and servicing bench at Mukesh Watch in Gotri, Vadodara"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <HorologyDividerBar />

      {/* Types of Watches & Mechanical Expertise */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
              Types of Watches We Handle
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Whether you wear an everyday analog wristwatch or a cherished
              mechanical timepiece, our shop near Pratham Char-Rasta on Makrand
              Desai Road provides careful bench attention.
            </p>
            <ul className="mt-6 space-y-3">
              {WATCH_TYPES.map((type) => (
                <li
                  key={type}
                  className="flex items-start gap-3 text-sm text-[#0F1012]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]"
                    aria-hidden="true"
                  />
                  <span>{type}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-7 sm:p-9 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D92D20] uppercase">
              Core Specialization
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1012]">
              Mechanical Watch Expertise
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Mechanical watches require patience and hands-on familiarity with
              gears, mainsprings, escapements, and balance assemblies. At Mukesh
              Watch, mechanical watch repair is our primary area of expertise.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Proper watch servicing matters because dried lubricants or dust
              inside a movement gradually increase friction and wear. Timely
              maintenance helps keep your watch running smoothly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/mechanical-watch-repair-vadodara/"
                className="rounded-full bg-[#0F1012] px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#27272A]"
              >
                Mechanical watch repair
              </Link>
              <Link
                href="/watch-servicing-vadodara/"
                className="rounded-full border border-[#D1D5DB] bg-white px-5 py-2.5 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-colors hover:border-[#0F1012]"
              >
                Watch servicing in Vadodara
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Common Watch Problems */}
      <section className="border-t border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
              Common Watch Problems We Address
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {COMMON_PROBLEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="h-full rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                  <h3 className="font-serif text-2xl font-semibold text-[#0F1012]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F5F6F8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SendWatchPhotoCta />
        </div>
      </div>

      {/* FAQs */}
      <section className="border-t border-[#E5E7EB] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-4">
            {REPAIR_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8] p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-[#0F1012]">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7">
            <Link
              href="/faq/"
              className="inline-block rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#27272A]"
            >
              View All FAQs
            </Link>
          </div>
        </div>
      </section>

      <VisitShopSection openingHours={settings.openingHours} />
    </>
  );
}
