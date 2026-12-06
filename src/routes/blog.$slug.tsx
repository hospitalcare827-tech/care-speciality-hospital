import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogDetailPage } from "@/components/blog-pages";
import { blogPosts } from "@/lib/blog-data";
import { blogPostHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find(({ slug }) => slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => (loaderData ? blogPostHead(loaderData) : {}),
  component: BlogDetailRoute,
});

function BlogDetailRoute() {
  return <BlogDetailPage post={Route.useLoaderData()} />;
}
