import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "@/lib/blog-data";
import { buildMetadata, getArticleSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SendWatchPhotoCta } from "@/components/SendWatchPhotoCta";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found | Mukesh Watch",
      description: "Watch care article at Mukesh Watch.",
      path: `/blog/${slug}/`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}/`,
    ogImage: article.image,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) notFound();

  const articleSchema = getArticleSchema({
    title: article.title,
    description: article.metaDescription,
    path: `/blog/${article.slug}/`,
    image: article.image,
    datePublished: article.datePublished,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="bg-[#F5F6F8] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog/" },
              { name: article.title, path: `/blog/${article.slug}/` },
            ]}
          />

          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#D92D20] uppercase">
            <span>{article.category}</span>
            <span>&bull;</span>
            <span className="text-[#6B7280]">{article.readTime}</span>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#0F1012] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            {article.excerpt}
          </p>

          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-medium text-[#202020] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#202020]/85 sm:text-base">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#202020]/85 sm:text-base">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Internal Links */}
          <div className="mt-12 border-t border-[#E8E5DE] pt-8">
            <h2 className="font-serif text-2xl font-medium text-[#202020]">
              Helpful Resources
            </h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {article.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block border border-[#E8E5DE] bg-white px-4 py-2 text-xs font-medium tracking-wider text-[#202020] uppercase transition-colors hover:border-[#A78B60] hover:text-[#A78B60]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <SendWatchPhotoCta compact />
          </div>

          <div className="mt-10 border-t border-[#E8E5DE] pt-6">
            <Link
              href="/blog/"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#202020] uppercase transition-colors hover:text-[#A78B60]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
