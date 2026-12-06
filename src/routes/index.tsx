import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { pageHead, hospitalSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "/",
      "Care Speciality Hospital | Multispeciality Hospital in Chakan, Pune",
      "Visit Care Speciality Hospital, a 25-bed hospital in Medankarwadi, Chakan, Pune. Find OPD consultations, ICU and emergency services, and directions.",
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(hospitalSchema()) }],
  }),
  component: HomePage,
});
