import { createFileRoute } from "@tanstack/react-router";
import mobileHeroImage from "@/assets/hospital-hero-mobile.webp";
import { HomePage } from "@/components/home-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead(
      "/",
      "Care Speciality Hospital | Multispeciality Hospital in Chakan, Pune",
      "Visit Care Speciality Hospital, a 25-bed hospital in Medankarwadi, Chakan, Pune. Find OPD consultations, ICU and emergency services, and directions.",
    );
    return {
      ...head,
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          href: mobileHeroImage,
          media: "(max-width: 767px)",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: HomePage,
});
