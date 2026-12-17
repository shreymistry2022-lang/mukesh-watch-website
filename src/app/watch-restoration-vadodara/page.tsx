import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getPublishedRestorations, getShopSettings } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SendWatchPhotoCta } from "@/components/SendWatchPhotoCta";
import { VisitShopSection } from "@/components/VisitShopSection";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Watch Restoration in Vadodara | Mukesh Watch",
  description:
    "Explore genuine watch restoration and repair work in Vadodara completed at Mukesh Watch in Gotri.",
  path: "/watch-restoration-vadodara/",
});

export default async function WatchRestorationGalleryPage() {
  const [projects, settings] = await Promise.all([
    getPublishedRestorations(),
    getShopSettings(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              {
                name: "Watch Restoration Gallery",
                path: "/watch-restoration-vadodara/",
              },
            ]}
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Before &amp; After Showcase</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Watch Restoration &amp; Repair Work in Vadodara
          </h1>
          <p className="mt-4 font-serif text-xl text-[#0F1012] sm:text-2xl">
            Every Watch Has a Story. We Help Bring It Back to Life.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Explore real watch restoration and repair projects completed by
            Mukesh Watch in Gotri, Vadodara. Drag the slider on any project to
            compare the before and after photographs.
          </p>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {projects.length > 0 ? (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 60}>
                  <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-5 shadow-[0_10px_30px_rgba(15,16,18,0.05)]">
                    <div>
                      <BeforeAfterSlider
                        beforeImage={project.beforeImage}
                        afterImage={project.afterImage}
                        title={project.title}
                      />
                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#D92D20] uppercase">
                          {project.watchType}
                        </span>
                        {project.completionDate && (
                          <span className="text-[11px] text-[#6B7280]">
                            {project.completionDate}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0F1012]">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                        {project.description}
                      </p>
                      <dl className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-3 text-xs">
                        <div>
                          <dt className="font-semibold text-[#0F1012]">
                            Original Condition:
                          </dt>
                          <dd className="text-[#6B7280]">
                            {project.originalCondition}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#0F1012]">
                            Repair Work Performed:
                          </dt>
                          <dd className="text-[#6B7280]">
                            {project.repairWork}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                      <Link
                        href={`/watch-restoration-vadodara/${project.slug}/`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#27272A]"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-10 text-center shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-14">
              <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
                Restoration Projects Coming Soon
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
                Only genuine before-and-after photographs of watches repaired by
                Mukesh Watch are published in this gallery. Real restoration
                projects are added directly by our workshop as they are
                completed and photographed.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact/"
                  className="rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
                >
                  Enquire About a Repair
                </Link>
              </div>
            </Reveal>
          )}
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
