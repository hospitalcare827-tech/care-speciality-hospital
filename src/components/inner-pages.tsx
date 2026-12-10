import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  FlaskConical,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Stethoscope,
} from "lucide-react";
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
import doctorPortrait from "@/assets/sachin kshirsager.png";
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
import receptionPhoto from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (1).jpeg";
import entrancePhoto from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (4).jpeg";
import exteriorPhoto from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (5).jpeg";
import icuEquipment from "@/assets/WhatsApp Image 2026-12-05 at 8.52.14 PM.jpeg";
import bedsideEquipment from "@/assets/WhatsApp Image 2026-12-05 at 8.52.17 PM.jpeg";
import patientRoom from "@/assets/WhatsApp Image 2026-12-05 at 8.52.19 PM.jpeg";
import hospitalSign from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (2).jpeg";
import officeDesk from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (3).jpeg";
import outdoorArea from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (6).jpeg";
import patientWard from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM.jpeg";
import wardInterior from "@/assets/WhatsApp Image 2026-12-05 at 8.52.22 PM (1).jpeg";
import workstation from "@/assets/WhatsApp Image 2026-12-05 at 8.52.22 PM.jpeg";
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
  parent?: "specialities" | "blog";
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
              <Link to={parent === "blog" ? "/blog" : "/specialities"}>
                {parent === "blog" ? "Blog" : "Specialities"}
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
  const [doctor] = doctorProfiles;

  return (
    <InnerPage
      title="About the hospital"
      description="A 25-bed multispeciality hospital caring for families in Chakan, Medankarwadi and nearby communities."
    >
      <section className="page-wrap section-space grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-9">
        <figure>
          <img
            src={opdPhoto}
            alt="Doctor speaking with a patient across a desk in the outpatient department"
            className="editorial-image"
          />
          <figcaption className="figure-note">Outpatient consultation</figcaption>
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
      <section
        id="doctor"
        aria-labelledby="doctor-heading"
        className="page-wrap section-space scroll-mt-28"
      >
        <h2 id="doctor-heading" className="section-title mb-7">
          Meet our hospital owner
        </h2>
        <article className="surface grid gap-6 sm:grid-cols-[minmax(0,1fr)_2fr] sm:items-center">
          <img
            className="w-full max-w-xs rounded-xl bg-secondary object-contain"
            src={doctorPortrait}
            alt={doctor.name}
            loading="lazy"
          />
          <div>
            <p className="text-sm font-semibold text-primary">{doctor.role}</p>
            <h3 className="mt-2 text-2xl font-bold">{doctor.name}</h3>
            <p className="mt-3 text-muted-foreground">{doctor.qualifications}</p>
            <p className="mt-2 text-muted-foreground">{doctor.experience}</p>
            <p className="mt-4 flex items-start gap-2">
              <CalendarDays aria-hidden="true" className="size-5 shrink-0" />
              {doctor.schedule}
            </p>
            <Button asChild className="mt-6">
              <a href={hospital.phoneLink}>Call the hospital</a>
            </Button>
          </div>
        </article>
        <div className="mt-8">
          <Faq
            items={[
              [
                "Who is Dr. Sachin S. Kshirsagar?",
                "Dr. Sachin S. Kshirsagar is the general physician listed at Care Speciality Hospital in Chakan. His listed qualifications are MD (General Physician), PGDEMS, DIHM (Ruby Hall Clinic, Pune) and Fellow in Internal Medicine. His profile lists 10 years of experience. Call the hospital for current consultation times.",
              ],
              [
                "How many beds does Care Speciality Hospital have?",
                <>
                  Care Speciality Hospital has 25 beds. The hospital is in Medankarwadi, Chakan, and
                  was established in 2018. See the{" "}
                  <Link className="action-link" to="/facilities">
                    hospital facilities
                  </Link>{" "}
                  for an overview, or contact the team to ask about current availability.
                </>,
              ],
            ]}
          />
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
      <section className="page-wrap section-space grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-9">
        <figure>
          <img src={photo.src} alt={photo.alt} className="editorial-image" />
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
      <section className="page-wrap pb-9 lg:pb-12">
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

const serviceGroups = [
  {
    title: "Emergency & Critical Care",
    icon: Activity,
    emergency: true,
    services: ["Emergency Services", "Intensive Care Unit (ICU)", "Industrial Trauma Care"],
  },
  {
    title: "Clinical Services",
    icon: Stethoscope,
    emergency: false,
    services: ["General Medicine", "Paediatrics", "Surgery", "Orthopaedics", "Gynaecology"],
  },
  {
    title: "Diagnostics & Support",
    icon: FlaskConical,
    emergency: false,
    services: ["Laboratory", "Pharmacy", "Physiotherapy"],
  },
] as const satisfies ReadonlyArray<{
  title: string;
  icon: typeof Activity;
  emergency: boolean;
  services: readonly (typeof hospitalServices)[number][];
}>;

const serviceLinks: Partial<
  Record<(typeof hospitalServices)[number], (typeof specialties)[number]["slug"]>
> = {
  "General Medicine": "general-healthcare",
  "Industrial Trauma Care": "trauma-care",
};

const serviceRowLink =
  "flex items-center justify-between gap-2 py-3 hover:underline focus-visible:underline";

export function FacilitiesPage() {
  return (
    <InnerPage
      title="Facilities & infrastructure"
      description={`Explore the clinical and support services at our ${hospital.beds}-bed hospital in Chakan.`}
    >
      <section className="page-wrap section-space">
        <h2 className="section-title mb-7">Services and facilities</h2>
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {serviceGroups.map(({ title, icon: Icon, emergency, services }) => (
            <section
              key={title}
              className={`flex flex-col rounded-2xl border p-5 lg:p-6 ${
                emergency
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-border bg-white last:bg-emerald-50/70"
              }`}
            >
              <Icon
                aria-hidden="true"
                className={`mb-4 size-10 ${emergency ? "text-emerald-300" : "text-primary"}`}
              />
              <h3 className="mb-3 text-lg font-bold">{title}</h3>
              <ul className={`divide-y ${emergency ? "divide-white/20" : "divide-border"}`}>
                {services.map((service) => {
                  const speciality = serviceLinks[service];
                  const content = (
                    <>
                      {service}
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                    </>
                  );
                  return (
                    <li key={service} className="text-sm font-medium">
                      {speciality ? (
                        <Link
                          to="/specialities/$speciality"
                          params={{ speciality }}
                          className={serviceRowLink}
                        >
                          {content}
                        </Link>
                      ) : (
                        <Link
                          to="/contact"
                          aria-label={`${service} — contact the hospital`}
                          className={serviceRowLink}
                        >
                          {content}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              {emergency && (
                <div className="mt-auto pt-5">
                  <Button asChild variant="secondary" className="w-full">
                    <a href={hospital.phoneLink}>
                      <Phone aria-hidden="true" /> Call Emergency
                    </a>
                  </Button>
                </div>
              )}
            </section>
          ))}
        </div>
        <h2 className="section-title mb-7">Hospital spaces</h2>
        <FacilityPlaceholderList full />
        <div className="mt-8">
          <Faq
            items={[
              [
                "Which medical services are available at Care Speciality Hospital?",
                <>
                  The hospital lists general medicine, paediatrics, surgery, orthopaedics,
                  industrial trauma care, emergency services, maternity care and OPD. Check the{" "}
                  <Link className="action-link" to="/specialities">
                    specialities overview
                  </Link>{" "}
                  or call the hospital to confirm which consultation is available before you visit.
                </>,
              ],
              [
                "What facilities are available at the hospital?",
                "The hospital lists an intensive care unit, patient rooms, wards and consultation areas. It also lists a pharmacy, laboratory and physiotherapy. The hospital team can confirm access to a particular facility or service for your planned visit.",
              ],
              [
                "Does Care Speciality Hospital provide emergency services?",
                <>
                  Emergency services are available at Care Speciality Hospital in Medankarwadi,
                  Chakan. For an urgent concern,{" "}
                  <a className="action-link" href={hospital.phoneLink}>
                    call {hospital.phone}
                  </a>{" "}
                  directly. The appointment and contact forms are for enquiries and open WhatsApp.
                </>,
              ],
            ]}
          />
        </div>
      </section>
      <ContactBand />
    </InnerPage>
  );
}

export function Faq({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return (
    <section className="max-w-3xl">
      <h2 className="section-title mb-6">Frequently asked questions</h2>
      {items.map(([question, answer]) => (
        <details className="mb-3 rounded-xl border bg-white p-5" key={question}>
          <summary className="cursor-pointer font-semibold">
            <h3 className="inline">{question}</h3>
          </summary>
          <p className="mt-3 leading-7 text-muted-foreground">{answer}</p>
        </details>
      ))}
    </section>
  );
}

export function PatientPage() {
  return (
    <InnerPage
      title="Patient information"
      description="Prepare for an outpatient visit or ask the hospital team about the care you need."
    >
      <div className="page-wrap section-space grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-9">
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
    src: receptionPhoto,
    alt: "Reception desk beneath the hospital logo",
    title: "Reception",
  },
  {
    src: exteriorPhoto,
    alt: "Care Speciality Hospital building lit up at night",
    title: "Hospital exterior",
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
  {
    src: icuEquipment,
    alt: "Medical equipment beside a hospital bed",
    title: "ICU equipment",
  },
  {
    src: bedsideEquipment,
    alt: "Medical equipment beside a blue hospital bed",
    title: "Bedside equipment",
  },
  {
    src: patientRoom,
    alt: "Blue hospital beds in a patient room",
    title: "Patient room",
  },
  {
    src: hospitalSign,
    alt: "Illuminated Care Speciality Hospital logo",
    title: "Hospital signage",
  },
  {
    src: officeDesk,
    alt: "Desk and computer in a hospital office",
    title: "Office desk",
  },
  {
    src: entrancePhoto,
    alt: "Care Speciality Hospital entrance with illuminated signage",
    title: "Hospital entrance",
  },
  {
    src: outdoorArea,
    alt: "Paved outdoor area at the hospital",
    title: "Hospital outdoor area",
  },
  {
    src: patientWard,
    alt: "Patient beds with privacy curtains",
    title: "Patient ward",
  },
  {
    src: wardInterior,
    alt: "Air conditioner mounted above a privacy curtain",
    title: "Ward interior",
  },
  {
    src: workstation,
    alt: "Hospital desk with equipment and wall notices",
    title: "Hospital workstation",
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
      {showExterior && (
        <>
          <figure className="mt-5">
            <img
              className="w-full rounded-2xl"
              src={entrancePhoto}
              alt="Care Speciality Hospital entrance with illuminated signage"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Hospital entrance
            </figcaption>
          </figure>
          <HospitalExteriorVideo />
        </>
      )}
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
      <div className="page-wrap section-space grid items-start gap-6 lg:grid-cols-2">
        <LocationPanel showExterior />
        <div className="grid gap-4">
          <div className="surface">
            <EnquiryForm heading="Contact enquiry" kind="general" />
          </div>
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
        <div className="lg:col-span-2">
          <Faq
            items={[
              [
                "Where is Care Speciality Hospital located in Chakan?",
                <>
                  Care Speciality Hospital is at {hospital.location}. Use{" "}
                  <a className="action-link" href={directions} target="_blank" rel="noreferrer">
                    Google Maps directions
                  </a>{" "}
                  to plan your route, or use the entrance photo above to recognise the hospital.
                </>,
              ],
              [
                "How can I contact Care Speciality Hospital?",
                <>
                  Call{" "}
                  <a className="action-link" href={hospital.phoneLink}>
                    {hospital.phone}
                  </a>{" "}
                  or{" "}
                  <a className="action-link" href={hospital.alternatePhoneLink}>
                    {hospital.alternatePhone}
                  </a>
                  . You can also use the form above to open a WhatsApp message. The hospital team
                  can help you check consultation availability, directions and what to bring to your
                  visit.
                </>,
              ],
            ]}
          />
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
      <div className="page-wrap section-space">
        <Faq
          items={[
            [
              "How can I enquire about an appointment?",
              <>
                Use the form to share your preferred service and visit date. It opens a prefilled
                message in WhatsApp that you can send to the hospital. Wait for the team to confirm
                availability before travelling, or use the{" "}
                <Link className="action-link" to="/contact">
                  contact page
                </Link>{" "}
                to call directly.
              </>,
            ],
          ]}
        />
      </div>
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
      <section className="page-wrap section-space space-y-7">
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
