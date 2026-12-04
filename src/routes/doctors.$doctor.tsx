import { createFileRoute, notFound } from "@tanstack/react-router";
import { DoctorPage, findDoctor } from "@/components/inner-pages";
import { hospital } from "@/lib/hospital-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/doctors/$doctor")({
  loader: ({ params }) => {
    const item = findDoctor(params.doctor);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData: doctor }) => {
    if (!doctor) return {};
    return pageHead(
      `/doctors/${doctor.slug}`,
      `${doctor.name} | ${hospital.name}`,
      `${doctor.service} · ${doctor.experience}. ${doctor.qualifications}.`,
    );
  },
  component: DetailPage,
});

function DetailPage() {
  return <DoctorPage doctor={Route.useLoaderData()} />;
}
