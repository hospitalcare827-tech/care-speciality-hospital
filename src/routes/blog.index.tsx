import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/components/blog-pages";
import { pages } from "@/lib/hospital-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead("/blog", pages.blog.title, pages.blog.description),
  component: BlogPage,
});
