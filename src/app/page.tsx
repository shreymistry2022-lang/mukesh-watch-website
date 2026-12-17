import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Cog,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { getPublishedRestorations, getShopSettings } from "@/lib/store";
import { SendWatchPhotoCta } from "@/components/SendWatchPhotoCta";
import { VisitShopSection } from "@/components/VisitShopSection";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { TrackedAnchor } from "@/components/TrackedLink";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { LiveAnalogWatch } from "@/components/LiveAnalogWatch";
import { InteractiveWatchAnatomy } from "@/components/InteractiveWatchAnatomy";
import { Reveal } from "@/components/Reveal";
import { WatchGearSvg } from "@/components/WatchGearSvg";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { AnimatedMovementCalibre } from "@/components/AnimatedMovementCalibre";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Watch Repair in Vadodara | Mukesh Watch, Gotri",
  description:
    "Looking for watch repair in Vadodara? Visit Mukesh Watch in Gotri for mechanical watch repair, wristwatch servicing, and watch sales. Call +91 9574563880.",
  path: "/",
});

const SERVICES = [
  {
    title: "Mechanical Watch Repair",
    description:
      "Careful bench repair for manual-wind and automatic mechanical wristwatches, addressing movement, crown, and timekeeping issues.",
    href: "/mechanical-watch-repair-vadodara/",
    icon: Cog,
  },
  {
    title: "Wristwatch Repair",
    description:
      "Practical repair for analog wristwatches—including crystal, stem, crown, and dial hand attention. Digital watches are not repaired.",
    href: "/watch-repair-vadodara/",
    icon: Wrench,
  },
  {
    title: "Watch Servicing",
    description:
      "Thorough movement inspection, cleaning, and lubrication to help preserve smooth operation and dependable timekeeping.",
    href: "/watch-servicing-vadodara/",
    icon: Clock,
  },
  {
    title: "Watch Maintenance",
    description:
      "Routine wristwatch care, gasket and strap checks, and practical guidance to protect your timepiece from dust and moisture.",
    href: "/watch-servicing-vadodara/",
    icon: ShieldCheck,
  },
  {
    title: "Watch Sales",
    description:
      "Explore wristwatches available at our Gotri shop with personalized assistance to help you choose a suitable timepiece.",
    href: "/watch-shop-vadodara/",
    icon: ShoppingBag,
  },
];

const WHY_CHOOSE = [
  {
    title: "Experience in Mechanical Watches",
    description:
      "Hands-on familiarity with manual and automatic mechanical movements, focused on patient diagnosis and careful bench work.",
    icon: Cog,
  },
  {
    title: "Personalized Customer Attention",
    description:
      "Direct conversation about what your watch needs—no guesswork, no rushed counters, and honest practical guidance.",
    icon: UserCheck,
  },
  {
    title: "Convenient Gotri Location",
    description:
      "Easy to reach at Krishnadham Apartment, Pratham Char-Rasta on Makrand Desai Road in Gotri, Vadodara.",
    icon: MapPin,
  },
  {
    title: "Watch Repairing & Sales",
    description:
      "A dedicated neighbourhood watchmaker offering both wristwatch repair services and watch sales under one roof.",
    icon: Sparkles,
  },
];

export default async function HomePage() {
  const [restorations, settings] = await Promise.all([
    getPublishedRestorations(),
    getShopSettings(),
  ]);

  const latestRestorations = restorations.slice(0, 3);

  return (
    <>
      {/* SECTION 1: HERO WITH STUDIO WHITE/GREY & BRUSHED SILVER AUTOMATIC WATCH */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8]">
        <FloatingWatchElements />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-12 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#0F1012] uppercase shadow-sm sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
              <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
              <span>Mukesh Watch &bull; Gotri, Vadodara</span>
            </div>
            <h1 className="mt-4 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#0F1012] sm:text-5xl lg:text-[3.6rem]">
              Reliable Watch Repair &amp; Watch Shop in Vadodara
            </h1>
            <div className="mt-4 block rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-sm sm:inline-block sm:px-5 sm:py-3.5">
              <p className="font-serif text-xl font-bold tracking-wide text-[#0F1012] sm:text-3xl">
                Mechanical Watch Specialist
              </p>
              <p className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#D92D20] uppercase sm:text-xs sm:tracking-[0.18em]">
                Watch Repair Shop in Gotri &bull; Wristwatch Servicing &amp; Sales
              </p>
            </div>
            <p className="mt-4 max-w-xl pr-10 text-sm leading-relaxed text-[#4B5563] sm:mt-5 sm:pr-0 sm:text-base">
              Looking for watch repair in Vadodara or a trusted watch repair
              shop in Gotri? Mukesh Watch provides mechanical watch repair,
              wristwatch servicing, watch restoration, and a watch shop in
              Vadodara with personalized customer care.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
              <TrackedAnchor
                href={SITE_CONFIG.phoneHref}
                eventName="phone_click"
                eventLocation="hero"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F1012] px-4 py-3 text-[11px] font-medium tracking-wider text-white uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272A] sm:px-6 sm:py-3.5 sm:text-xs"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Now</span>
              </TrackedAnchor>
              <TrackedAnchor
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventLocation="hero"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-[11px] font-medium tracking-wider text-white uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A] sm:px-6 sm:py-3.5 sm:text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </TrackedAnchor>
              <TrackedAnchor
                href={SITE_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="directions_click"
                eventLocation="hero"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-4 py-3 text-[11px] font-medium tracking-wider text-[#0F1012] uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F1012] sm:col-span-1 sm:px-6 sm:py-3.5 sm:text-xs"
              >
                <Navigation
                  className="h-3.5 w-3.5 text-[#D92D20]"
                  aria-hidden="true"
                />
                <span>Get Directions</span>
              </TrackedAnchor>
            </div>
          </div>

          <div className="relative pb-6 sm:pb-12 lg:col-span-6">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_18px_45px_rgba(15,16,18,0.08)]">
              <Image
                src="/images/editorial/watch-repair-mukesh-watch-vadodara.jpg"
                alt="Watchmaker repairing a mechanical wristwatch movement with brass tweezers at Mukesh Watch in Gotri, Vadodara"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            {/* Large Floating Live Brushed-Silver Automatic Watch */}
            <div className="animate-float-slow mt-6 flex justify-center sm:absolute sm:-bottom-8 sm:-left-6 sm:mt-0 sm:block z-20">
              <LiveAnalogWatch />
            </div>

            {/* Floating Horology Craft Pill */}
            <div className="animate-float-delayed -top-4 right-3 z-20 hidden rounded-2xl border border-[#E5E7EB] bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-md sm:absolute sm:flex sm:items-center sm:gap-2.5">
              <Cog
                className="h-4 w-4 text-[#0F1012] animate-spin-slow"
                aria-hidden="true"
              />
              <div className="leading-tight">
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase">
                  Mechanical Expertise
                </span>
                <span className="block text-[10px] text-[#6B7280]">
                  Manual &amp; Automatic Care
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOROLOGICAL CRAFT STRIP IN BETWEEN */}
      <HorologyDividerBar />

      {/* SECTION 2: ABOUT MUKESH WATCH */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24">
        <div
          className="pointer-events-none absolute -right-14 bottom-6 hidden opacity-20 sm:block"
          aria-hidden="true"
        >
          <WatchGearSvg className="h-52 w-52 animate-spin-slow" teeth={16} variant="steel" />
        </div>
        <div
          className="pointer-events-none absolute right-24 top-10 hidden opacity-30 sm:block"
          aria-hidden="true"
        >
          <WatchGearSvg className="h-24 w-24 animate-spin-reverse-slow" teeth={12} variant="gold" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] shadow-[0_12px_36px_rgba(15,16,18,0.06)]">
              <Image
                src="/images/editorial/wristwatch-servicing-vadodara.jpg"
                alt="Watchmaker workbench with precision screwdrivers, loupe, and wristwatch for servicing in Vadodara"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
              About Mukesh Watch
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
              A Passion for Watches. A Commitment to Craftsmanship.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Mukesh Watch is a local watch repair and sales shop located in
              Gotri, Vadodara. We specialize in mechanical watches and provide
              careful attention to every watch brought to our shop. Our focus is
              on practical repair solutions, careful workmanship and personalized
              customer service.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
              We repair various types of wristwatches—with particular expertise
              in mechanical movements—except digital watches.
            </p>
            <div className="mt-7">
              <Link
                href="/about-us/"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-[0.16em] text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
              >
                <span>Learn More About Us</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES (FLOATING ROUNDED WHITE CARDS OVER STUDIO GREY) */}
      <section className="relative overflow-hidden bg-[#F5F6F8] py-16 sm:py-24">
        <div
          className="pointer-events-none absolute -right-20 top-12 hidden opacity-20 sm:block"
          aria-hidden="true"
        >
          <WatchGearSvg className="h-72 w-72 animate-spin-slow" teeth={16} variant="steel" />
        </div>
        <div
          className="pointer-events-none absolute -left-20 bottom-8 hidden opacity-25 sm:block"
          aria-hidden="true"
        >
          <WatchGearSvg className="h-60 w-60 animate-spin-reverse-slow" teeth={14} variant="gold" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
              Our Services
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
              Watch Repairing &amp; Sales Services
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] sm:text-base">
              Dedicated care for mechanical and analog wristwatches in Gotri,
              Vadodara.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={idx * 70}>
                  <div className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_10px_30px_rgba(15,16,18,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,16,18,0.1)]">
                    <div className="p-7">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F6F8] text-[#0F1012] transition-colors duration-300 group-hover:bg-[#0F1012] group-hover:text-white">
                        <Icon
                          className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-semibold text-[#0F1012]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
                        {service.description}
                      </p>
                    </div>
                    <Link
                      href={service.href}
                      className="flex items-center justify-between bg-[#0F1012] px-7 py-4 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors group-hover:bg-[#1F2226]"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MECHANICAL WATCH ANATOMY EXPLORER */}
      <InteractiveWatchAnatomy />

      {/* SECTION 4: WATCH RESTORATION PREVIEW */}
      <section className="border-t border-[#E5E7EB] bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
                Restoration Gallery
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
                Every Watch Has a Story. We Help Bring It Back to Life.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                Explore real watch repair and restoration work completed at
                Mukesh Watch. See the difference through actual before-and-after
                photographs.
              </p>
            </Reveal>
            <Link
              href="/watch-restoration-vadodara/"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272A]"
            >
              <span>Explore All Restorations</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {latestRestorations.length > 0 ? (
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {latestRestorations.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-[0_10px_30px_rgba(15,16,18,0.05)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(15,16,18,0.09)]"
                >
                  <div>
                    <BeforeAfterSlider
                      beforeImage={project.beforeImage}
                      afterImage={project.afterImage}
                      title={project.title}
                    />
                    <p className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-[#D92D20] uppercase">
                      {project.watchType}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1012]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#6B7280]">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                    <Link
                      href={`/watch-restoration-vadodara/${project.slug}/`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#0F1012] uppercase transition-colors hover:text-[#D92D20]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <Reveal className="mt-12 rounded-3xl border border-[#E5E7EB] bg-white p-8 text-center shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-12">
              <p className="font-serif text-2xl font-semibold text-[#0F1012]">
                Real Restoration Showcase
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6B7280]">
                Only genuine before-and-after photographs of watches repaired at
                Mukesh Watch are published here. New restoration projects are
                added directly by our workshop as they are documented.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/watch-restoration-vadodara/"
                  className="rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#27272A]"
                >
                  Visit Restoration Gallery
                </Link>
                <TrackedAnchor
                  href={SITE_CONFIG.whatsappPhotoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventLocation="restoration_empty_cta"
                  className="rounded-full border border-[#D1D5DB] bg-white px-6 py-3 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-colors hover:border-[#0F1012]"
                >
                  Send Watch Photo on WhatsApp
                </TrackedAnchor>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* SEND WATCH PHOTO CTA */}
      <div className="bg-[#F5F6F8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SendWatchPhotoCta />
        </div>
      </div>

      {/* SECTION 5: WHY CHOOSE MUKESH WATCH? */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
              Why Choose Mukesh Watch?
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70}>
                  <div className="group h-full rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_34px_rgba(15,16,18,0.06)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F1012] shadow-sm transition-colors group-hover:bg-[#0F1012] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#0F1012]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: MECHANICAL WATCH EXPERTISE (OBSIDIAN BLACK & SILVER/RED) */}
      <section className="relative overflow-hidden border-t border-[#E5E7EB] bg-[#0F1012] py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute -right-16 -top-16 opacity-20"
          aria-hidden="true"
        >
          <WatchGearSvg className="h-80 w-80 animate-spin-slow" teeth={18} variant="gold" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
              <span>Mechanical Watch Specialist</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-white sm:text-5xl">
              Specialized Attention for Mechanical Watches.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
              A mechanical watch operates through finely balanced springs,
              gears, pivots, and jewels working in continuous motion. Unlike
              disposable electronics, a mechanical timepiece rewards careful
              handling, clean lubrication, and patient adjustment.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Whether your watch winds manually or automatically, regular
              inspection and timely servicing help prevent unnecessary wear and
              keep the movement running smoothly.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/mechanical-watch-repair-vadodara/"
                className="rounded-full bg-white px-6 py-3.5 text-xs font-semibold tracking-wider text-[#0F1012] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F6F8]"
              >
                Mechanical Watch Repair
              </Link>
              <Link
                href="/watch-servicing-vadodara/"
                className="rounded-full border border-white/40 px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#0F1012]"
              >
                Watch Servicing
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative lg:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden border border-[#E5E0D5] bg-white">
              <Image
                src="/images/editorial/mechanical-watch-repair-gotri.jpg"
                alt="Macro close-up of an exposed mechanical watch movement showing brass gears and balance wheel in Gotri"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="animate-float-slow -bottom-8 -right-4 z-20 hidden sm:absolute sm:block">
              <AnimatedMovementCalibre size="md" showControls={false} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: CUSTOMER REVIEWS */}
      <section className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20">
        <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
            Customer Feedback
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
            What Our Customers Say.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
            We believe in genuine, unedited feedback from people who have
            visited Mukesh Watch in Gotri, Vadodara. Read verified customer
            reviews directly on our Google Business Profile.
          </p>
          <div className="mt-8">
            <a
              href={settings.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272A]"
            >
              <span>Read Our Google Reviews</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* SECTION 8: VISIT OUR SHOP */}
      <VisitShopSection openingHours={settings.openingHours} />

      {/* SECTION 9: FINAL CTA */}
      <section className="border-t border-[#E5E7EB] bg-[#0F1012] py-16 text-white sm:py-20">
        <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Looking for Watch Repair in Vadodara? Contact Mukesh Watch Today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            Visit Mukesh Watch in Gotri, Vadodara, or contact us directly to
            discuss your watch repair requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrackedAnchor
              href={SITE_CONFIG.phoneHref}
              eventName="phone_click"
              eventLocation="final_cta"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold tracking-wider text-[#0F1012] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F6F8]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Now</span>
            </TrackedAnchor>
            <TrackedAnchor
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventLocation="final_cta"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </TrackedAnchor>
            <TrackedAnchor
              href={SITE_CONFIG.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="directions_click"
              eventLocation="final_cta"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-white"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Directions</span>
            </TrackedAnchor>
          </div>
        </Reveal>
      </section>
    </>
  );
}
