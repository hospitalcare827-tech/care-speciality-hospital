# Care Speciality Hospital

A responsive TanStack Start website for Care Speciality Hospital in Chakan, Pune. Appointment and contact forms prepare WhatsApp messages in the visitor’s browser. The website has no enquiry database.

## Local development

Run `bun install`, then `bun run dev`. Use `bun run test` to run the route tests and `bun run build` to build for production.

## Content and production configuration

- The default public origin is `https://care-speciality-hospital.vercel.app`. If the primary site moves, set `VITE_PUBLIC_SITE_URL` to the new HTTPS origin at build time and update the URLs in `public/sitemap.xml`. Update the XML file when public pages are added, renamed or removed.
- After deployment, verify the public property in Google Search Console and submit `sitemap.xml` in the Sitemaps report. Use URL Inspection to check important pages and request indexing when needed.
- Update hospital details and confirmed services in `src/lib/hospital-data.ts`. Update doctor profiles and gallery content in `src/components/inner-pages.tsx`.
- Replace the labelled placeholders with verified facility photos, doctor information, patient feedback with permission, and the exact map pin when available.
- The logo in `public/care-speciality-hospital-logo.png` is the original uploaded file.

## Social links and photography

- The floating social buttons use the hospital's Facebook and Instagram links by default. Set VITE_INSTAGRAM_URL or VITE_FACEBOOK_URL to override the corresponding link.
- The illustrative healthcare images in `src/assets/stock` combine ImageGen scenes set in India with licensed [Pexels](https://www.pexels.com/license/) stock photos. Replace them with approved Care Speciality Hospital photography when it becomes available.
