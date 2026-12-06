import { createFileRoute, Link } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-pages";
import { blogPosts } from "@/lib/blog-data";
import { mainNavigation, specialties } from "@/lib/hospital-data";
import { pageHead, siteOrigin } from "@/lib/seo";

const description = "Find hospital pages, speciality services and health articles in one place.";
const hospitalPages = [
  ...mainNavigation,
  { label: "Specialities", to: "/specialities" },
  { label: "Appointment enquiry", to: "/appointment" },
  { label: "Patient information", to: "/patient-information" },
  { label: "Privacy policy", to: "/privacy" },
] as const;

export const Route = createFileRoute("/sitemap")({
  head: () => pageHead("/sitemap", "Sitemap | Care Speciality Hospital, Chakan", description),
  component: SitemapPage,
});

function SitemapPage() {
  return (
    <InnerPage title="Sitemap" description={description}>
      <div className="page-wrap section-space">
        <nav aria-label="Sitemap" className="grid gap-4 md:grid-cols-3">
          <section className="surface">
            <h2 className="mb-4 text-xl font-bold">Hospital pages</h2>
            <ul className="space-y-3 text-sm">
              {hospitalPages.map(({ label, to }) => (
                <li key={to}>
                  <Link className="action-link" to={to}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="surface">
            <h2 className="mb-4 text-xl font-bold">Specialities</h2>
            <ul className="space-y-3 text-sm">
              {specialties.map(({ slug, name }) => (
                <li key={slug}>
                  <Link
                    className="action-link"
                    to="/specialities/$speciality"
                    params={{ speciality: slug }}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="surface">
            <h2 className="mb-4 text-xl font-bold">Health articles</h2>
            <ul className="space-y-3 text-sm leading-6">
              {blogPosts.map(({ slug, title }) => (
                <li key={slug}>
                  <Link className="action-link" to="/blog/$slug" params={{ slug }}>
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </nav>
        {siteOrigin() && (
          <a className="action-link mt-5 inline-block text-sm" href="/sitemap.xml">
            XML sitemap
          </a>
        )}
      </div>
    </InnerPage>
  );
}
