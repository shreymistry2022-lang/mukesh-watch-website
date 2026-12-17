import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { getShopSettings } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SendWatchPhotoCta } from "@/components/SendWatchPhotoCta";
import { VisitShopSection } from "@/components/VisitShopSection";
import { TrackedAnchor } from "@/components/TrackedLink";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { AnimatedMovementCalibre } from "@/components/AnimatedMovementCalibre";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Mechanical Watch Repair Vadodara | Mukesh Watch",
  description:
    "Mechanical watch repair in Vadodara and Gotri. Mukesh Watch specializes in mechanical watch servicing, maintenance, and manual or automatic wristwatch repair.",
  path: "/mechanical-watch-repair-vadodara/",
});

const MECHANICAL_ISSUES = [
  {
    title: "Irregular Timekeeping",
    description:
      "A watch running noticeably fast or slow due to magnetization, balance regulation needs, or aged movement oils.",
  },
  {
    title: "Power Reserve & Winding Trouble",
    description:
      "Manual-wind or automatic watches stopping prematurely, or crowns that feel stiff or slip while winding.",
  },
  {
    title: "Automatic Rotor & Movement Wear",
    description:
      "Sluggish automatic winding or rattling rotor assemblies that need careful inspection and cleaning.",
  },
  {
    title: "Impact or Moisture Damage",
    description:
      "Stopped movements after a knock or drop, or condensation inside the dial that requires prompt drying and servicing.",
  },
];

export default async function MechanicalWatchRepairPage() {
  const settings = await getShopSettings();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              {
                name: "Mechanical Watch Repair",
                path: "/mechanical-watch-repair-vadodara/",
              },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
                <span>Mechanical Watch Specialist</span>
              </div>
              <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
                Mechanical Watch Repair in Vadodara
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Mechanical wristwatches—whether manual-wind or automatic—are
                intricate instruments driven by springs and gears rather than a
                battery. At Mukesh Watch in Gotri, Vadodara, we provide
                mechanical watch repair in Gotri, mechanical watch servicing,
                and mechanical watch maintenance.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <TrackedAnchor
                  href={SITE_CONFIG.phoneHref}
                  eventName="phone_click"
                  eventLocation="mechanical_repair_page"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </TrackedAnchor>
                <TrackedAnchor
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventLocation="mechanical_repair_page"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </TrackedAnchor>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_18px_45px_rgba(15,16,18,0.08)]">
                <Image
                  src="/images/editorial/mechanical-watch-repair-gotri.jpg"
                  alt="Exposed mechanical wristwatch movement repaired in Gotri showing brass gears and balance wheel"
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

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
                How Mechanical Movements Work
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                Inside a mechanical watch, energy stored in a coiled mainspring
                is released gradually through a train of precision gears. The
                escapement and oscillating balance wheel divide that energy into
                steady beats, driving the hands across the dial.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                In a manual-wind watch, you wind the mainspring by turning the
                crown. In an automatic watch, a weighted rotor winds the spring
                as your wrist moves during the day.
              </p>
            </div>
            <div className="border-t border-[#E5E7EB] pt-6">
              <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
                Why Servicing &amp; Maintenance Matter
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                Because dozens of tiny metal pivots and jewels are in constant
                motion, clean lubrication is essential. Careful mechanical watch
                service—cleaning, inspecting worn parts, lubricating, and
                regulating—helps preserve the movement and keeps your timepiece
                dependable.
              </p>
              <div className="mt-5">
                <Link
                  href="/watch-servicing-vadodara/"
                  className="inline-block rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#27272A]"
                >
                  Learn About Watch Servicing
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="flex justify-center rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-6 sm:p-8 lg:col-span-5">
            <AnimatedMovementCalibre size="md" showControls />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
              Common Mechanical Watch Problems
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {MECHANICAL_ISSUES.map((issue, idx) => (
              <Reveal key={issue.title} delay={idx * 60}>
                <div className="h-full rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                  <h3 className="font-serif text-2xl font-semibold text-[#0F1012]">
                    {issue.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                    {issue.description}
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

      <VisitShopSection openingHours={settings.openingHours} />
    </>
  );
}
