import { directions, doctorProfiles, hospital, specialties } from "@/lib/hospital-data";
import type { BlogPost } from "@/lib/blog-data";
import hospitalExterior from "@/assets/hospital-exterior-poster.webp";
import doctorPortrait from "@/assets/doctor-portrait.webp";

const publishedSiteOrigin = "https://www.carespecialityhospital.co.in";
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
  options: {
    image?: typeof hospitalShareImage;
    name?: string;
    post?: BlogPost;
    speciality?: (typeof specialties)[number];
  } = {},
) {
  const origin = siteOrigin();
  const canonical = origin ? origin + path : undefined;
  const {
    image = hospitalShareImage,
    name = title.split(" | ")[0] ?? title,
    post,
    speciality,
  } = options;
  const imageUrl = origin ? new URL(image.src, origin).href : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: post ? "article" : "website" },
      { property: "og:site_name", content: hospital.name },
      { name: "twitter:card", content: imageUrl ? "summary_large_image" : "summary" },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      ...(post
        ? [
            { property: "article:published_time", content: post.published },
            { property: "article:modified_time", content: post.updated },
            { property: "article:section", content: post.category },
          ]
        : []),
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
    scripts: origin
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": pageEntities(origin, path, name, description, options),
            }).replace(/</g, "\\u003c"),
          },
        ]
      : [],
  };
}

function hospitalSchema(origin: string) {
  return {
    "@type": ["Hospital", "MedicalOrganization"],
    "@id": `${origin}/#hospital`,
    name: hospital.name,
    url: `${origin}/`,
    image: new URL(hospitalExterior, origin).href,
    logo: `${origin}/care-speciality-hospital-logo.png`,
    foundingDate: String(hospital.established),
    hasMap: directions,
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

function pageEntities(
  origin: string,
  path: string,
  name: string,
  description: string,
  { post, speciality }: { post?: BlogPost; speciality?: (typeof specialties)[number] },
) {
  const url = origin + path;
  const hospitalRef = { "@id": `${origin}/#hospital` };
  const websiteRef = { "@id": `${origin}/#website` };
  const pageRef = { "@id": `${url}#webpage` };
  const doctor = doctorProfiles[0];
  const physicianId = `${origin}/about#doctor`;
  const breadcrumbs = [
    { name: "Home", item: origin + "/" },
    ...(post ? [{ name: "Blog", item: origin + "/blog" }] : []),
    ...(speciality ? [{ name: "Specialities", item: origin + "/specialities" }] : []),
    { name, item: url },
  ];
  const primary = post ? "#article" : speciality ? "#service" : undefined;
  const graph: Record<string, unknown>[] = [
    {
      "@type": post || speciality ? "MedicalWebPage" : "WebPage",
      ...pageRef,
      url,
      name,
      description,
      inLanguage: "en-IN",
      isPartOf: websiteRef,
      ...(post ? {} : { about: hospitalRef }),
      ...(primary ? { mainEntity: { "@id": url + primary } } : {}),
      ...(path === "/"
        ? { mainEntity: hospitalRef }
        : { breadcrumb: { "@id": url + "#breadcrumb" } }),
    },
  ];

  if (path === "/") {
    graph.push(hospitalSchema(origin), {
      "@type": "WebSite",
      ...websiteRef,
      url: origin + "/",
      name: hospital.name,
      inLanguage: "en-IN",
      publisher: hospitalRef,
    });
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...item,
      })),
    });
  }
  if (path === "/about") {
    graph.push({
      "@type": "IndividualPhysician",
      "@id": physicianId,
      url: physicianId,
      name: doctor.name,
      description: doctor.qualifications,
      image: new URL(doctorPortrait, origin).href,
      location: hospitalRef,
      mainEntityOfPage: pageRef,
    });
  }
  if (speciality) {
    graph.push({
      "@type": "Service",
      "@id": url + "#service",
      name: speciality.name,
      description: speciality.detail,
      provider: hospitalRef,
      areaServed: { "@type": "City", name: "Chakan" },
      url,
    });
  }
  if (post) {
    graph.push({
      "@type": "BlogPosting",
      "@id": url + "#article",
      headline: post.title,
      description: post.description,
      datePublished: post.published,
      dateModified: post.updated,
      articleSection: post.category,
      inLanguage: "en-IN",
      image: new URL(post.image.src, origin).href,
      mainEntityOfPage: pageRef,
      publisher: hospitalRef,
      citation: post.sources.map(({ url }) => url),
    });
  }
  return graph;
}

export function blogPostHead(post: BlogPost) {
  return pageHead(`/blog/${post.slug}`, post.seoTitle, post.description, {
    image: post.image,
    name: post.title,
    post,
  });
}
