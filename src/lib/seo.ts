import { hospital } from "@/lib/hospital-data";
import type { BlogPost } from "@/lib/blog-data";
import hospitalExterior from "@/assets/hospital-exterior-poster.webp";

const publishedSiteOrigin = "https://care-speciality-hospital.vercel.app";
const hospitalShareImage = {
  src: hospitalExterior,
  alt: "Exterior of Care Speciality Hospital in Chakan",
};

export function siteOrigin() {
  const base = import.meta.env["VITE_PUBLIC_SITE_URL"]?.trim() || publishedSiteOrigin;
  try {
    const url = new URL(base);
    if (url.protocol === "https:" && (base === url.origin || base === url.origin + "/"))
      return url.origin;
  } catch {
    return undefined;
  }
  return undefined;
}

export function pageHead(
  path: string,
  title: string,
  description: string,
  image = hospitalShareImage,
) {
  const origin = siteOrigin();
  const canonical = origin ? origin + path : undefined;
  const imageUrl = origin ? new URL(image.src, origin).href : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: hospital.name },
      { name: "twitter:card", content: imageUrl ? "summary_large_image" : "summary" },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      ...(imageUrl
        ? [
            { property: "og:image", content: imageUrl },
            { property: "og:image:alt", content: image.alt },
            { name: "twitter:image", content: imageUrl },
            { name: "twitter:image:alt", content: image.alt },
          ]
        : []),
    ],
    links: canonical ? [{ rel: "canonical", href: canonical }] : [],
  };
}

export function hospitalSchema() {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "@id": origin ? `${origin}/#hospital` : undefined,
    name: hospital.name,
    url: origin ? `${origin}/` : undefined,
    image: origin ? new URL(hospitalExterior, origin).href : undefined,
    logo: origin ? `${origin}/care-speciality-hospital-logo.png` : undefined,
    telephone: hospital.phoneLink.slice("tel:".length),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: hospital.alternatePhoneLink.slice("tel:".length),
      contactType: "patient enquiries",
    },
    areaServed: { "@type": "City", name: "Chakan" },
    address: {
      "@type": "PostalAddress",
      streetAddress: hospital.streetAddress,
      addressLocality: "Chakan",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };
}

export function blogPostHead(post: BlogPost) {
  const path = `/blog/${post.slug}`;
  const head = pageHead(path, post.seoTitle, post.description, post.image);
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
