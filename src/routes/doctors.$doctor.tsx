import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { doctorProfiles } from "@/lib/hospital-data";

export const Route = createFileRoute("/doctors/$doctor")({
  beforeLoad: ({ params }) => {
    if (!doctorProfiles.some(({ slug }) => slug === params.doctor)) throw notFound();
    throw redirect({ to: "/about", hash: "doctor", statusCode: 301 });
  },
});
