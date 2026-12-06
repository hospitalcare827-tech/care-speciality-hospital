import { createFileRoute } from "@tanstack/react-router";
import { blogPosts } from "@/lib/blog-data";
import { doctorProfiles, hospital, specialties } from "@/lib/hospital-data";
import { siteOrigin } from "@/lib/seo";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        const origin = siteOrigin() ?? "";
        const link = (title: string, path: string, description: string) =>
          `- [${title}](${origin}${path}): ${description}`;

        const lines = [
          `# ${hospital.name}`,
          "",
          `> A ${hospital.beds}-bed multispeciality hospital in ${hospital.shortLocation}, established in ${hospital.established}.`,
          "",
          `Address: ${hospital.location}.`,
          `Hospital phone numbers: ${hospital.phone} and ${hospital.alternatePhone}.`,
          "Appointment forms open a WhatsApp enquiry. The hospital confirms availability separately.",
          "",
          "## Hospital information",
          "",
          link("About the hospital", "/about", "Hospital overview and patient questions."),
          link(doctorProfiles[0].name, "/about#doctor", doctorProfiles[0].qualifications + "."),
          link("Facilities", "/facilities", "Services and hospital spaces."),
          link("Patient information", "/patient-information", "Preparing for a visit."),
          link("Appointment enquiry", "/appointment", "Ask about appointment availability."),
          link("Contact", "/contact", "Phone numbers, enquiries and directions."),
          "",
          "## Specialities",
          "",
          ...specialties.map(({ name, slug, short }) => link(name, `/specialities/${slug}`, short)),
          "",
          "## Health articles",
          "",
          ...blogPosts.map(({ title, slug, description }) =>
            link(title, `/blog/${slug}`, description),
          ),
          "",
          "## Optional",
          "",
          link("Sitemap", "/sitemap", "Links to all public pages."),
          "",
        ];

        return new Response(lines.join("\n"), {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
