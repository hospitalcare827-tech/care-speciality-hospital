import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Faq, InnerPage } from "@/components/inner-pages";
import { Button } from "@/components/ui/button";
import { blogPosts, type BlogPost } from "@/lib/blog-data";
import { hospital, pages } from "@/lib/hospital-data";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function BlogMeta({ post, showUpdated = false }: { post: BlogPost; showUpdated?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
      <span className="rounded-full bg-secondary px-3 py-1 font-semibold text-primary">
        {post.category}
      </span>
      <time dateTime={post.published}>{dateFormatter.format(new Date(post.published))}</time>
      {showUpdated && (
        <span>
          Updated{" "}
          <time dateTime={post.updated}>{dateFormatter.format(new Date(post.updated))}</time>
        </span>
      )}
    </div>
  );
}

function BlogCards({ posts }: { posts: readonly BlogPost[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="flex min-w-0">
          <Link
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <div className="overflow-hidden">
              <img
                src={post.image.src}
                alt={post.image.alt}
                width={900}
                height={507}
                className="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                decoding="async"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <BlogMeta post={post} />
              <h3 className="mt-4 text-xl font-bold leading-snug group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                {post.description}
              </p>
              <span className="action-link mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-primary/25 px-3 py-2 text-sm">
                Read More <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BlogPage() {
  return (
    <InnerPage title="Health Tips & Medical Insights" description={pages.blog.description}>
      <section className="page-wrap section-space">
        <h2 className="section-title mb-7">Latest articles</h2>
        <BlogCards posts={blogPosts} />
      </section>
    </InnerPage>
  );
}

export function BlogDetailPage({ post }: { post: BlogPost }) {
  return (
    <InnerPage title={post.title} description={post.description} parent="blog">
      <article className="page-wrap section-space">
        <header className="mx-auto max-w-4xl">
          <BlogMeta post={post} showUpdated />
          <img
            src={post.image.src}
            alt={post.image.alt}
            width={900}
            height={507}
            className="mt-6 h-auto w-full rounded-2xl"
            decoding="async"
          />
        </header>
        <div className="mx-auto mt-7 max-w-3xl space-y-7">
          <p className="text-lg leading-8">{post.intro}</p>
          {post.sections.map(({ heading, paragraphs, subheading, bullets }) => (
            <section key={heading} className="space-y-4">
              <h2 className="text-2xl font-bold">{heading}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-8">
                  {paragraph}
                </p>
              ))}
              {subheading && <h3 className="pt-1 text-lg font-bold">{subheading}</h3>}
              {bullets && (
                <ul className="list-disc space-y-2 pl-6 leading-7">
                  {bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section className="rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
            <h2 className="text-xl font-bold">Related medical information</h2>
            <p className="mt-2 leading-7">{post.relatedInfo.text}</p>
            <Link
              className="action-link mt-3 inline-flex items-center gap-2"
              to="/specialities/$speciality"
              params={{ speciality: post.relatedInfo.service }}
            >
              {post.relatedInfo.label} <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </section>
          <Faq items={post.faqs} />
          <section>
            <h2 className="text-xl font-bold">Sources</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-6">
              {post.sources.map(({ label, url }) => (
                <li key={url}>
                  <a className="action-link underline" href={url}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              This article provides general health information. A qualified clinician can advise you
              based on your symptoms and medical history.
            </p>
          </section>
          <section className="surface">
            <h2 className="text-xl font-bold">Speak with the hospital team</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/appointment" search={{ service: post.relatedInfo.service }}>
                  Book an Appointment
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline">
                <a href={hospital.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" /> WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={hospital.phoneLink}>
                  <Phone aria-hidden="true" /> Call Now
                </a>
              </Button>
            </div>
          </section>
        </div>
      </article>
      <section className="border-t border-border bg-secondary/55">
        <div className="page-wrap section-space">
          <h2 className="section-title mb-6">Related blogs</h2>
          <BlogCards posts={blogPosts.filter(({ slug }) => slug !== post.slug)} />
          <Link className="action-link mt-6 inline-flex items-center gap-2" to="/blog">
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to Blog
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
