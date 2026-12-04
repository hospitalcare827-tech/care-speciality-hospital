import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarDays, Clock3, MapPin, MessageCircle, Phone, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AppointmentSection,
  ContactBand,
  FacilityPlaceholderList,
  PageIntro,
  SpecialtyGrid,
  VisitFacts,
} from "@/components/hospital-sections";
import { EnquiryForm } from "@/components/enquiry-form";
import {
  hospital,
  specialties,
  directions,
  doctorProfiles,
  hospitalServices,
} from "@/lib/hospital-data";
import doctorPortrait from "@/assets/doctor-portrait.webp";
import hospitalExteriorVideo from "@/assets/hospital_exterior.mp4";
import hospitalExteriorPoster from "@/assets/hospital-exterior-poster.webp";
import breadcrumbImage from "@/assets/clinical-banner.webp";
import specialRoomPhoto from "@/assets/gallery-special-room.webp";
import icuPhoto from "@/assets/gallery-icu.webp";
import opdPhoto from "@/assets/gallery-opd.webp";
import ceremonyPhoto from "@/assets/gallery-ceremony.webp";
import groupPhoto from "@/assets/gallery-group.webp";
import teamPhoto from "@/assets/gallery-team.webp";
import officePhoto from "@/assets/gallery-office.webp";
import aboutPhoto from "@/assets/stock/about-intro.jpg";
import patientPhoto from "@/assets/stock/patient-info.jpg";
import { specialityPhotos } from "@/lib/stock-photos";

export function InnerPage({
  title,
  description,
  parent,
  children,
}: {
  title: string;
  description: string;
  parent?: "specialities" | "doctors";
  children: ReactNode;
}) {
  return (
    <>
      <div className="inner-page-banner relative isolate">
        <img
          src={breadcrumbImage}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-[25%_bottom] md:object-bottom"
        />
        <nav
          aria-label="Breadcrumb"
          className="page-wrap flex flex-wrap gap-3 py-4 text-sm text-foreground"
        >
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          {parent && (
            <>
              <Link to={parent === "doctors" ? "/doctors" : "/specialities"}>
                {parent === "doctors" ? "Doctors" : "Specialities"}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
        <PageIntro eyebrow={hospital.shortLocation} title={title} description={description} />
      </div>
      {children}
    </>
  );
}

export function AboutPage() {
  return (
    <InnerPage
      title="About the hospital"
      description="A 25-bed multispeciality hospital caring for families in Chakan, Medankarwadi and nearby communities."
    >
      <section className="page-wrap section-space grid gap-10 lg:grid-cols-2 lg:items-center">
        <figure>
          <img
            src={aboutPhoto}
            alt="Doctor listening to an older patient"
            className="editorial-image"
          />
          <figcaption className="figure-note">Illustrative image</figcaption>
        </figure>
        <div>
          <h2 className="section-title">Healthcare close to home</h2>
          <p className="mt-4 leading-8 text-muted-foreground">
            {hospital.name} opened in {hospital.established} in Medankarwadi, Chakan. The{" "}
            {hospital.beds}-bed hospital offers general medicine, paediatrics, surgery,
            orthopaedics, industrial trauma care and gynaecology, with an ICU and emergency
            services.
          </p>
          <div className="mt-8">
            <VisitFacts />
          </div>
        </div>
      </section>
      <section className="bg-secondary/60">
        <div className="page-wrap section-space grid gap-5 md:grid-cols-3">
          {[
            [
              "Mission",
              "Make patient-focused hospital care accessible to families in the local community.",
            ],
            [
              "Vision",
              "Be a dependable local point of contact for families seeking hospital care.",
            ],
            [
              "Values",
              "Treat patients with dignity, communicate clearly and respect each family's circumstances.",
            ],
          ].map(([title, copy]) => (
            <article className="surface" key={title}>
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 leading-7 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactBand />
    </InnerPage>
  );
}

export function SpecialitiesPage() {
  return (
    <InnerPage
      title="Our specialities"
      description="Explore the services available in Chakan and speak with the hospital team about your visit."
    >
      <section aria-label="Hospital services" className="page-wrap section-space">
        <SpecialtyGrid />
      </section>
      <ContactBand />
    </InnerPage>
  );
}

export function SpecialityPage({ service }: { service: (typeof specialties)[number] }) {
  const photo = specialityPhotos[service.icon].detail;
  const questions = {
    maternity: [
      "Can I ask about a maternity visit?",
      "Contact the hospital to discuss available maternity services and visit arrangements.",
    ],
    health: [
      "How do I enquire about general healthcare?",
      "Call or share a brief enquiry on WhatsApp so the team can guide you on visit availability.",
    ],
    trauma: [
      "How do I reach the hospital for an urgent concern?",
      <>
        Call{" "}
        <a className="action-link" href={hospital.phoneLink}>
          {hospital.phone}
        </a>{" "}
        directly to discuss available trauma services.
      </>,
    ],
    opd: [
      "How can I check OPD timings?",
      "Call the hospital for current outpatient timings and consultation availability.",
    ],
  } as const;
  return (
    <InnerPage title={service.name} description={service.short} parent="specialities">
      <section className="page-wrap section-space grid gap-10 lg:grid-cols-2 lg:items-center">
        <figure>
          <img src={photo.src} alt={photo.alt} className="editorial-image" />
          <figcaption className="figure-note">Illustrative image</figcaption>
        </figure>
        <div>
          <h2 className="section-title">Planning your visit</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{service.detail}</p>
          <Button asChild className="mt-6">
            <Link to="/appointment" search={{ service: service.slug }}>
              Enquire about {service.name}
            </Link>
          </Button>
        </div>
      </section>
      <section className="page-wrap pb-16">
        <Faq
          items={[
            questions[service.icon],
            [
              "Is my preferred visit date confirmed when I enquire?",
              "Please wait for the hospital team to confirm availability and visit arrangements.",
            ],
          ]}
        />
      </section>
      <ContactBand />
    </InnerPage>
  );
}

export function FacilitiesPage() {
  return (
    <InnerPage
      title="Facilities & infrastructure"
      description={`Explore the clinical and support services at our ${hospital.beds}-bed hospital in Chakan.`}
    >
      <section className="page-wrap section-space">
        <h2 className="section-title mb-7">Services and facilities</h2>
        <ul className="mb-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {hospitalServices.map((service) => (
            <li className="surface font-semibold" key={service}>
              {service}
            </li>
          ))}
        </ul>
        <h2 className="section-title mb-7">Hospital spaces</h2>
        <FacilityPlaceholderList full />
      </section>
      <ContactBand />
    </InnerPage>
  );
}

export function findDoctor(slug: string) {
  return doctorProfiles.find((doctor) => doctor.slug === slug);
}

export function DoctorsPage() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const results = doctorProfiles.filter((doctor) =>
    `${doctor.name} ${doctor.service} ${doctor.qualifications}`.toLowerCase().includes(search),
  );
  return (
    <InnerPage
      title="Our doctors"
      description="Meet our physician and contact the hospital for current consultation times."
    >
      <section className="page-wrap section-space">
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 font-semibold">
            Search profiles
            <input
              className="field"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or service"
            />
          </label>
        </div>
        <p role="status" className="mb-5 text-sm text-muted-foreground">
          {results.length
            ? `${results.length} ${results.length === 1 ? "profile" : "profiles"}`
            : "No matching profiles."}
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((doctor) => (
            <article className="surface" key={doctor.slug}>
              <img
                className="mb-5 aspect-[4/3] w-full rounded-xl bg-secondary object-contain"
                src={doctorPortrait}
                alt={doctor.name}
                loading="lazy"
              />
              <p className="text-sm font-semibold text-primary">{doctor.service}</p>
              <h2 className="mt-2 text-lg font-bold">{doctor.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{doctor.qualifications}</p>
              <p className="mb-4 mt-2 text-sm text-muted-foreground">{doctor.experience}</p>
              <Link className="action-link" to="/doctors/$doctor" params={{ doctor: doctor.slug }}>
                View profile
              </Link>
            </article>
          ))}
        </div>
      </section>
      <ContactBand />
    </InnerPage>
  );
}

export function DoctorPage({ doctor }: { doctor: NonNullable<ReturnType<typeof findDoctor>> }) {
  return (
    <InnerPage
      title={doctor.name}
      description={`${doctor.service} · ${doctor.experience}`}
      parent="doctors"
    >
      <section className="page-wrap section-space grid gap-8 md:grid-cols-[1fr_2fr]">
        <img
          className="w-full max-w-sm rounded-3xl bg-secondary object-contain"
          src={doctorPortrait}
          alt={doctor.name}
        />
        <div className="surface">
          <h2 className="section-title">Qualifications</h2>
          <p className="mt-4 text-muted-foreground">{doctor.qualifications}</p>
          <p className="mt-4 flex gap-2">
            <CalendarDays aria-hidden="true" />
            {doctor.schedule}
          </p>
          <Button asChild className="mt-6">
            <a href={hospital.phoneLink}>Call the hospital</a>
          </Button>
        </div>
      </section>
    </InnerPage>
  );
}

export function Faq({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return (
    <div className="max-w-3xl">
      <h2 className="section-title mb-6">Frequently asked questions</h2>
      {items.map(([question, answer]) => (
        <details className="mb-3 rounded-xl border bg-white p-5" key={question}>
          <summary className="cursor-pointer font-semibold">{question}</summary>
          <p className="mt-3 leading-7 text-muted-foreground">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function PatientPage() {
  return (
    <InnerPage
      title="Patient information"
      description="Prepare for an outpatient visit or ask the hospital team about the care you need."
    >
      <div className="page-wrap section-space grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="surface self-start">
          <h2 className="section-title">Before you visit</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 text-muted-foreground">
            <li>Call or message the hospital with your preferred service.</li>
            <li>Confirm timings and directions with the team.</li>
            <li>Ask whether to bring previous reports, prescriptions or other documents.</li>
          </ol>
          <img
            src={patientPhoto}
            alt="A nurse helping a family prepare for a visit"
            className="mt-6 aspect-video w-full rounded-xl object-cover"
            loading="lazy"
          />
          <p className="figure-note">Illustrative image</p>
        </section>
        <Faq
          items={[
            [
              "When is the hospital open?",
              "Emergency services are available. Call the hospital for service-specific and OPD timings.",
            ],
            [
              "Can I arrange a visit through WhatsApp?",
              "Yes. Send an enquiry and wait for the hospital to confirm availability.",
            ],
            ["Where is the hospital?", hospital.location],
          ]}
        />
      </div>
      <ContactBand />
    </InnerPage>
  );
}

const galleryPhotos = [
  {
    src: specialRoomPhoto,
    alt: "Two blue patient beds in the special room",
    title: "Special room",
  },
  {
    src: icuPhoto,
    alt: "Hospital beds and medical equipment in the intensive care unit",
    title: "Intensive care unit",
  },
  {
    src: opdPhoto,
    alt: "Consultation desks and chairs in the outpatient department",
    title: "Outpatient department",
  },
  {
    src: ceremonyPhoto,
    alt: "Group posing with an award at a ceremony",
    title: "Hospital ceremony",
  },
  {
    src: groupPhoto,
    alt: "Group posing beside a desk in a decorated room",
    title: "Group photograph",
  },
  {
    src: teamPhoto,
    alt: "Group selfie with hospital staff",
    title: "Hospital team",
  },
  {
    src: officePhoto,
    alt: "Man seated at a desk decorated with flowers",
    title: "Hospital office",
    imageClassName: "object-[center_35%]",
  },
];

export function GalleryGrid({ preview = false }: { preview?: boolean }) {
  const photos = preview ? galleryPhotos.slice(0, 3) : galleryPhotos;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map(({ src, alt, title, imageClassName }) => (
        <figure className="gallery-tile aspect-[4/3]" key={title}>
          <img className={imageClassName} src={src} alt={alt} loading="lazy" decoding="async" />
          <figcaption>{title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function GalleryPage() {
  return (
    <InnerPage
      title="Gallery"
      description="Photos of Care Speciality Hospital, its facilities, team and events."
    >
      <section className="page-wrap section-space" aria-label="Gallery images">
        <GalleryGrid />
      </section>
    </InnerPage>
  );
}

function HospitalExteriorVideo() {
  const player = useRef<HTMLVideoElement>(null);
  const [hasPlayed, setHasPlayed] = useState(false);

  return (
    <figure className="relative mt-6 overflow-hidden rounded-xl bg-black">
      <video
        ref={player}
        aria-label="Hospital exterior"
        className="block aspect-video w-full"
        controls={hasPlayed}
        playsInline
        poster={hospitalExteriorPoster}
        preload="none"
        tabIndex={hasPlayed ? 0 : -1}
        onPlay={() => setHasPlayed(true)}
      >
        <source src={hospitalExteriorVideo} type="video/mp4" />
        <a href={hospitalExteriorVideo}>Open the hospital exterior video</a>
      </video>
      {!hasPlayed && (
        <button
          type="button"
          aria-label="Play hospital exterior video"
          className="group absolute inset-0 flex cursor-pointer items-end justify-between gap-3 bg-gradient-to-t from-black/90 via-black/5 to-transparent p-4 text-left text-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:p-5"
          onClick={() => {
            const video = player.current;
            if (!video) return;
            void video
              .play()
              .then(() => video.focus())
              .catch(() => setHasPlayed(true));
          }}
        >
          <span>
            <span className="block text-xs font-semibold">Hospital exterior</span>
            <span className="block font-bold leading-tight sm:text-xl">{hospital.name}</span>
          </span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-primary shadow-lg transition-transform group-hover:scale-105">
            <Play aria-hidden="true" className="size-5 fill-current" />
          </span>
        </button>
      )}
    </figure>
  );
}

export function LocationPanel({ showExterior = false }: { showExterior?: boolean }) {
  return (
    <div className="location-panel rounded-3xl border p-7 sm:p-10">
      <MapPin aria-hidden="true" className="mb-5 size-9 text-primary" />
      <h2 className="section-title">Find us in Chakan</h2>
      <p className="mt-3 leading-7 text-muted-foreground">{hospital.location}</p>
      {showExterior && <HospitalExteriorVideo />}
      <Button asChild className="mt-6">
        <a href={directions} target="_blank" rel="noreferrer">
          Get directions
        </a>
      </Button>
    </div>
  );
}

export function ContactPage() {
  return (
    <InnerPage
      title="Contact us"
      description="Speak directly with the hospital team about appointments, services or visiting."
    >
      <div className="page-wrap section-space grid gap-6 lg:grid-cols-2">
        <div className="grid gap-4">
          <LocationPanel showExterior />
          <div className="surface space-y-4">
            <a className="action-link flex items-center gap-2" href={hospital.phoneLink}>
              <Phone size={18} aria-hidden="true" />
              {hospital.phone}
            </a>
            <a className="action-link flex items-center gap-2" href={hospital.alternatePhoneLink}>
              <Phone size={18} aria-hidden="true" />
              {hospital.alternatePhone}
            </a>
            <a
              className="action-link flex items-center gap-2"
              href={hospital.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Message on WhatsApp
            </a>
            <p className="flex items-center gap-2">
              <Clock3 size={18} aria-hidden="true" /> Emergency services available
            </p>
          </div>
        </div>
        <div className="surface self-start">
          <EnquiryForm heading="Contact enquiry" kind="general" />
        </div>
      </div>
    </InnerPage>
  );
}

export function AppointmentPage({ service }: { service: string | undefined }) {
  return (
    <InnerPage
      title="Appointment enquiry"
      description="Share your preferred service and visit date via WhatsApp. The hospital team can confirm availability with you."
    >
      <AppointmentSection
        initialSpeciality={specialties.find((item) => item.slug === service)?.name ?? ""}
      />
      <ContactBand />
    </InnerPage>
  );
}

export function PrivacyPage() {
  return (
    <InnerPage
      title="Privacy policy"
      description="How the Care Speciality Hospital website handles information you enter in its enquiry forms."
    >
      <section className="page-wrap section-space space-y-9">
        {[
          [
            "Website enquiries",
            "The form uses the details you enter to compose a WhatsApp message in your browser. This website does not have a form database and does not save a copy of your enquiry.",
          ],
          [
            "WhatsApp and external services",
            "WhatsApp receives the prefilled text when its link opens. When you send it in WhatsApp, the message is shared with the hospital. WhatsApp and any external directions or font services operate under their own privacy policies.",
          ],
          [
            "Information to share",
            "Include only the contact details and brief context needed for your enquiry. Call the hospital to ask how to share sensitive medical records.",
          ],
        ].map(([title, copy]) => (
          <div key={title} className="max-w-3xl">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3 leading-8 text-muted-foreground">{copy}</p>
          </div>
        ))}
        <div>
          <h2 className="text-xl font-bold">Privacy questions</h2>
          <a className="action-link mt-3 inline-block" href={hospital.phoneLink}>
            {hospital.phone}
          </a>
        </div>
      </section>
    </InnerPage>
  );
}
