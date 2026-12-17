import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { getShopSettings } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VisitShopSection } from "@/components/VisitShopSection";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "About Mukesh Watch | Watch Repair Shop in Vadodara",
  description:
    "Learn about Mukesh Watch, an independent watch repair and watch sales shop in Gotri, Vadodara, specializing in mechanical watch repair and personalized service.",
  path: "/about-us/",
});

export default async function AboutUsPage() {
  const settings = await getShopSettings();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "About Us", path: "/about-us/" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Independent Watchmaker &bull; Gotri, Vadodara</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            About Mukesh Watch.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            An independent local watch repair and watch sales shop serving
            customers in Gotri and across Vadodara.
          </p>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
              Craftsmanship, Patience, and Personal Attention.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              <p>
                Mukesh Watch is an independent watch repairing and watch sales
                business located at Krishnadham Apartment, Pratham Char-Rasta,
                Makrand Desai Road in Gotri, Vadodara.
              </p>
              <p>
                With years of hands-on watch repair experience and particular
                expertise in mechanical watches, we approach every wristwatch
                with patience and care. Whether a customer brings in a daily
                analog wristwatch or a mechanical timepiece that has stopped
                running, we take the time to inspect it properly and explain
                practical repair options.
              </p>
              <p>
                Alongside repair and servicing, Mukesh Watch also offers watch
                sales with personalized customer attention. Please note that we
                repair various types of watches except digital watches.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/watch-repair-vadodara/"
                className="rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
              >
                Explore Watch Repair
              </Link>
              <Link
                href="/contact/"
                className="rounded-full border border-[#D1D5DB] bg-white px-6 py-3.5 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-all hover:-translate-y-0.5 hover:border-[#0F1012]"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] shadow-[0_18px_45px_rgba(15,16,18,0.08)]">
              <Image
                src="/images/editorial/wristwatch-servicing-vadodara.jpg"
                alt="Watchmaker workbench and tools for wristwatch repair at Mukesh Watch in Gotri, Vadodara"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <VisitShopSection openingHours={settings.openingHours} />
    </>
  );
}
