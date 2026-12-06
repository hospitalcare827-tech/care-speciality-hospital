import { hospital, specialties } from "@/lib/hospital-data";
import { blogPosts, type BlogPost } from "@/lib/blog-data";

export const indexablePaths = [
  "/",
  "/about",
  "/specialities",
  "/facilities",
  "/appointment",
  "/patient-information",
  "/gallery",
  "/blog",
  "/contact",
  "/privacy",
  ...specialties.map(({ slug }) => `/specialities/${slug}`),
  ...blogPosts.map(({ slug }) => `/blog/${slug}`),
];

export function siteOrigin() {
  const base = import.meta.env["VITE_PUBLIC_SITE_URL"]?.trim();
  try {
    const url = new URL(base);
    if (url.protocol === "https:" && (base === url.origin || base === url.origin + "/"))
      return url.origin;
  } catch {
    return undefined;
  }
  return undefined;
}

export function pageHead(path: string, title: string, description: string, image?: string) {
  const origin = siteOrigin();
  const canonical = origin ? origin + path : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: hospital.name },
      { name: "twitter:card", content: image && origin ? "summary_large_image" : "summary" },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      ...(image && origin ? [{ property: "og:image", content: new URL(image, origin).href }] : []),
    ],
    links: canonical ? [{ rel: "canonical", href: canonical }] : [],
  };
}

export function hospitalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.name,
    url: siteOrigin(),
    telephone: [hospital.phone, hospital.alternatePhone],
    address: {
      "@type": "PostalAddress",
      streetAddress: hospital.streetAddress,
      addressLocality: "Chakan, Khed, Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };
}

export function blogPostHead(post: BlogPost) {
  const path = `/blog/${post.slug}`;
  const head = pageHead(path, post.seoTitle, post.description, post.image.src);
  const origin = siteOrigin();
  const absolute = (pathname: string) => (origin ? new URL(pathname, origin).href : undefined);
  const url = absolute(path);
  const article = {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    articleSection: post.category,
    inLanguage: "en-IN",
    image: absolute(post.image.src),
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: hospital.name, url: absolute("/about") },
    publisher: { "@type": "Organization", name: hospital.name, url: absolute("/") },
  };
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absolute("/blog") },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return {
    ...head,
    meta: [
      ...head.meta.map((meta) =>
        "property" in meta && meta.property === "og:type" ? { ...meta, content: "article" } : meta,
      ),
      { property: "article:published_time", content: post.published },
      { property: "article:section", content: post.category },
      ...(origin ? [{ property: "og:image:alt", content: post.image.alt }] : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": origin ? [article, breadcrumbs] : [article],
        }).replace(/</g, "\\u003c"),
      },
    ],
  };
}
