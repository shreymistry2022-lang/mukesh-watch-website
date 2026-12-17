import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMetadata({
  title: "Watch Care & Mechanical Watch Blog | Mukesh Watch Vadodara",
  description:
    "Educational guides on mechanical watch maintenance, common watch problems, servicing, and wristwatch care from Mukesh Watch in Gotri, Vadodara.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Blog", path: "/blog/" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Watchmaker Notes</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Watch Care &amp; Horology Guides.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Practical, straightforward articles to help you understand and care
            for your mechanical and analog wristwatches.
          </p>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-[#F5F6F8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 60}>
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_10px_30px_rgba(15,16,18,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,16,18,0.1)]">
                  <div>
                    <Link
                      href={`/blog/${article.slug}/`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8]"
                    >
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#D92D20] uppercase">
                        <span>{article.category}</span>
                        <span>&bull;</span>
                        <span className="text-[#6B7280]">{article.readTime}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0F1012]">
                        <Link
                          href={`/blog/${article.slug}/`}
                          className="transition-colors hover:text-[#D92D20]"
                        >
                          {article.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${article.slug}/`}
                    className="flex items-center justify-between bg-[#0F1012] px-6 py-4 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors group-hover:bg-[#1F2226]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
