import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

export function canonicalUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const withTrailing = cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
  return `${SITE_CONFIG.siteUrl}${withTrailing}`;
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage = "/images/editorial/watch-repair-mukesh-watch-vadodara.jpg",
  type = "website",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const url = canonicalUrl(path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type,
      images: [
        {
          url: ogImage.startsWith("http")
            ? ogImage
            : `${SITE_CONFIG.siteUrl}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        ogImage.startsWith("http")
          ? ogImage
          : `${SITE_CONFIG.siteUrl}${ogImage}`,
      ],
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.siteUrl}/#localbusiness`,
    name: SITE_CONFIG.name,
    description:
      "Independent watch repair and watch sales shop in Gotri, Vadodara, specializing in mechanical watch repair, watch servicing, wristwatch maintenance, and watch sales (excluding digital watches).",
    url: `${SITE_CONFIG.siteUrl}/`,
    telephone: "+91-9574563880",
    image: `${SITE_CONFIG.siteUrl}/images/editorial/wristwatch-servicing-vadodara.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Vadodara",
      },
      {
        "@type": "Place",
        name: "Gotri, Vadodara",
      },
    ],
    knowsAbout: [
      "Mechanical watch repair",
      "Mechanical watch servicing",
      "Wristwatch repair",
      "Watch maintenance",
      "Watch sales",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.siteUrl}/#website`,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.siteUrl}/`,
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: `${SITE_CONFIG.siteUrl}${article.image}`,
    datePublished: article.datePublished,
    mainEntityOfPage: canonicalUrl(article.path),
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.siteUrl}/`,
    },
  };
}

export function getFaqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
