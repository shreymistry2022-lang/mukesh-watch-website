import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { getPublishedRestorations } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/watch-repair-vadodara/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/mechanical-watch-repair-vadodara/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/watch-servicing-vadodara/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/watch-shop-vadodara/", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/watch-restoration-vadodara/", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/about-us/", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/faq/", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/blog/", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const restorations = await getPublishedRestorations();

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((item) => ({
    url: `${SITE_CONFIG.siteUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${SITE_CONFIG.siteUrl}/blog/${article.slug}/`,
    lastModified: new Date(article.datePublished),
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const restorationEntries: MetadataRoute.Sitemap = restorations.map((item) => ({
    url: `${SITE_CONFIG.siteUrl}/watch-restoration-vadodara/${item.slug}/`,
    lastModified: new Date(item.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries, ...restorationEntries];
}
