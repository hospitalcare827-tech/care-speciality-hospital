import { createFileRoute, Link } from "@tanstack/react-router";
import doctorProfileImage from "@/assets/doctor profile.png";
import ownerPortrait from "@/assets/sachin kshirsager.png";
import { InnerPage } from "@/components/inner-pages";
import { Button } from "@/components/ui/button";
import { doctorDirectory, doctorProfiles } from "@/lib/hospital-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/doctors/")({
  head: () =>
    pageHead(
      "/doctors",
      "Our Doctors | Care Speciality Hospital",
      "Find doctors and their specialties at Care Speciality Hospital in Chakan, Pune.",
    ),
  component: DoctorsPage,
});

function DoctorsPage() {
  const [owner] = doctorProfiles;

  return (
    <InnerPage
      title="Our doctors"
      description="Explore our doctors by specialty. Contact the hospital for current consultation times and availability."
    >
      <section className="page-wrap section-space">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Doctor directory">
          <li className="surface">
            <img
              src={ownerPortrait}
              alt={owner.name}
              width={120}
              height={120}
              className="mb-5 ml-1 mt-1 size-[120px] rounded-full bg-secondary object-cover object-top ring-2 ring-primary/30 ring-offset-4"
            />
            <p className="text-sm font-semibold text-primary">{owner.role}</p>
            <h2 className="mt-2 text-xl font-bold">{owner.name}</h2>
            <Link className="action-link mt-3 inline-block" to="/about" hash="doctor">
              View profile
            </Link>
          </li>
          {doctorDirectory.map((doctor) => (
            <li className="surface" key={doctor.name}>
              <img
                src={doctorProfileImage}
                alt=""
                width={120}
                height={120}
                loading="lazy"
                className="mb-5 ml-1 mt-1 size-[120px] rounded-full bg-secondary object-contain ring-2 ring-primary/30 ring-offset-4"
              />
              <p className="text-sm font-semibold text-primary">{doctor.service}</p>
              <h2 className="mt-2 text-xl font-bold">{doctor.name}</h2>
              <p className="mt-3 leading-7 text-muted-foreground">{doctor.qualifications}</p>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-8">
          <Link to="/appointment">Book appointment</Link>
        </Button>
      </section>
    </InnerPage>
  );
}
