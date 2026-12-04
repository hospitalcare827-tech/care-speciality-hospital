import { Link } from "@tanstack/react-router";
import { BedDouble, Clock3, HeartHandshake, MapPin } from "lucide-react";
import doctorPortrait from "@/assets/doctor-portrait.webp";
import { doctorProfiles, hospital } from "@/lib/hospital-data";
import { Button } from "@/components/ui/button";
import { Eyebrow, FacilityPlaceholderList } from "@/components/hospital-sections";
import { GalleryGrid, LocationPanel } from "@/components/inner-pages";

export function HomeFacilitiesAndDoctors() {
  const [doctor] = doctorProfiles;
  const strengths = [
    {
      Icon: HeartHandshake,
      title: "Patient-focused care",
      detail: "Ask our team about services and visit arrangements.",
    },
    { Icon: MapPin, title: "Local healthcare", detail: "In Medankarwadi, Chakan, Pune." },
    {
      Icon: BedDouble,
      title: `${hospital.beds}-bed hospital`,
      detail: "Enquire about current bed availability.",
    },
    {
      Icon: Clock3,
      title: "Emergency services",
      detail: "Call the hospital directly for urgent enquiries.",
    },
  ];
  return (
    <>
      <section className="bg-[#20254e] text-white">
        <div className="page-wrap section-space grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-emerald-200">
              Why choose Care Speciality Hospital
            </p>
            <h2 className="section-title mt-4 max-w-md">A local hospital for your family’s care</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {strengths.map(({ Icon, title, detail }) => (
              <article className="rounded-2xl border border-white/20 bg-white/5 p-5" key={title}>
                <Icon aria-hidden="true" className="mb-4 size-6 text-emerald-200" />
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-wrap section-space">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Facilities</Eyebrow>
            <h2 className="section-title mt-3">Hospital spaces</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/facilities">Explore facilities</Link>
          </Button>
        </div>
        <FacilityPlaceholderList />
      </section>
      <section className="bg-secondary/55">
        <div className="page-wrap section-space grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow>Our doctors</Eyebrow>
            <h2 className="section-title mt-3">Meet our physician</h2>
            <p className="mt-4 max-w-md leading-7 text-muted-foreground">
              Contact the hospital for current consultation times and doctor availability.
            </p>
            <Button asChild className="mt-6">
              <Link to="/doctors">Explore doctor profiles</Link>
            </Button>
          </div>
          <article className="surface grid items-center gap-6 sm:grid-cols-[0.65fr_1fr]">
            <img
              className="w-full rounded-xl bg-secondary object-contain"
              src={doctorPortrait}
              alt={doctor.name}
              loading="lazy"
            />
            <div>
              <p className="text-sm font-semibold text-primary">{doctor.service}</p>
              <h3 className="mt-2 text-xl font-bold">{doctor.name}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{doctor.qualifications}</p>
              <p className="mt-2 text-sm text-muted-foreground">{doctor.experience}</p>
              <Link
                className="action-link mt-3 inline-block"
                to="/doctors/$doctor"
                params={{ doctor: doctor.slug }}
              >
                View profile
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export function HomeGallery() {
  return (
    <section className="page-wrap section-space">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="section-title mt-3">Hospital gallery</h2>
        </div>
        <Button asChild variant="outline">
          <Link to="/gallery">View gallery</Link>
        </Button>
      </div>
      <GalleryGrid preview />
    </section>
  );
}

export function HomeLocation() {
  return (
    <section className="page-wrap section-space">
      <LocationPanel />
    </section>
  );
}
