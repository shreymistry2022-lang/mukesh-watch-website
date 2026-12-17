import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { getPublishedRestorations, getRestorationBySlug } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { TrackedAnchor } from "@/components/TrackedLink";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getRestorationBySlug(slug);
  if (!project) {
    return buildMetadata({
      title: "Restoration Project Not Found | Mukesh Watch",
      description: "Watch restoration project details at Mukesh Watch, Vadodara.",
      path: `/watch-restoration-vadodara/${slug}/`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${project.title} | Watch Restoration | Mukesh Watch`,
    description: project.description,
    path: `/watch-restoration-vadodara/${project.slug}/`,
    ogImage: project.afterImage,
  });
}

export default async function RestorationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getRestorationBySlug(slug);
  if (!project) notFound();

  const all = await getPublishedRestorations();
  const related = all.filter((item) => item.id !== project.id).slice(0, 3);

  const whatsappText = encodeURIComponent(
    `Hello Mukesh Watch, I saw your restoration project "${project.title}" and would like to enquire about a watch repair.`
  );

  return (
    <>
      <section className="border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              {
                name: "Watch Restorations",
                path: "/watch-restoration-vadodara/",
              },
              {
                name: project.title,
                path: `/watch-restoration-vadodara/${project.slug}/`,
              },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.18em] text-[#D92D20] uppercase">
            <span>{project.watchType}</span>
            {project.completionDate && (
              <>
                <span>&bull;</span>
                <span className="text-[#6B7280]">{project.completionDate}</span>
              </>
            )}
          </div>

          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            {project.title}
          </h1>

          <div className="mt-8 rounded-3xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:p-6">
            <BeforeAfterSlider
              beforeImage={project.beforeImage}
              afterImage={project.afterImage}
              title={project.title}
            />
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-sm md:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-[#0F1012]">
                Project Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="space-y-5 rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-sm md:col-span-5">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D92D20] uppercase">
                  Original Condition
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0F1012]">
                  {project.originalCondition}
                </p>
              </div>
              <div className="border-t border-[#E5E7EB] pt-4">
                <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D92D20] uppercase">
                  Repair Work Performed
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0F1012]">
                  {project.repairWork}
                </p>
              </div>
              <div className="border-t border-[#E5E7EB] pt-4">
                <TrackedAnchor
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventLocation="restoration_detail"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </TrackedAnchor>
              </div>
            </div>
          </div>

          {project.additionalImages && project.additionalImages.length > 0 && (
            <div className="mt-12">
              <h2 className="font-serif text-2xl font-medium text-[#202020]">
                Additional Photographs
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {project.additionalImages.map((img, i) => (
                  <div
                    key={img}
                    className="aspect-[4/3] overflow-hidden border border-[#E8E5DE] bg-[#F1EFE9]"
                  >
                    <img
                      src={img}
                      alt={`${project.title} — detail photograph ${i + 1}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 border-t border-[#E8E5DE] pt-8">
            <Link
              href="/watch-restoration-vadodara/"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#202020] uppercase transition-colors hover:text-[#A78B60]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Restorations</span>
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-medium text-[#202020]">
              Related Restoration Projects
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/watch-restoration-vadodara/${item.slug}/`}
                  className="group border border-[#E8E5DE] bg-[#FAF9F6] p-4 transition-colors hover:border-[#A78B60]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F1EFE9]">
                    <img
                      src={item.afterImage}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-3 text-[10px] font-medium tracking-[0.18em] text-[#A78B60] uppercase">
                    {item.watchType}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[#202020]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
