import type { ReactNode } from "react";
import {
  ArrowRight,
  Baby,
  BedDouble,
  Check,
  Clock3,
  HeartPulse,
  MapPin,
  Phone,
  ShieldPlus,
  Stethoscope,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImage from "@/assets/hospital-hero.webp";
import mobileHeroImage from "@/assets/hospital-hero-mobile.webp";
import icuRoom from "@/assets/hospital-icu.webp";
import mobileIcuRoom from "@/assets/hospital-icu-mobile.webp";
import journeyImage from "@/assets/stock/patient-journey.jpg";
import appointmentImage from "@/assets/stock/appointment.jpg";
import { specialityPhotos } from "@/lib/stock-photos";
import roomImage from "@/assets/stock/room.jpg";
import receptionImage from "@/assets/stock/reception.jpg";
import wardImage from "@/assets/stock/ward.jpg";
import consultationImage from "@/assets/stock/consultation.jpg";
import hospitalRoom from "@/assets/WhatsApp Image 2026-12-05 at 8.52.19 PM.jpeg";
import hospitalReception from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM (1).jpeg";
import hospitalWard from "@/assets/WhatsApp Image 2026-12-05 at 8.52.21 PM.jpeg";
import hospitalConsultationRoom from "@/assets/gallery-opd.webp";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { hospital, specialties } from "@/lib/hospital-data";

const iconMap = {
  maternity: Baby,
  health: HeartPulse,
  trauma: ShieldPlus,
  opd: Stethoscope,
} as const;

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
      <span aria-hidden="true" className="h-px w-7 bg-primary" />
      {children}
    </p>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-9 lg:py-10">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-4xl text-2xl leading-tight font-bold text-foreground sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full border border-primary/10 md:block"
      />
    </section>
  );
}

export function SpecialtyCard({
  specialty,
  compact,
}: {
  specialty: (typeof specialties)[number];
  compact: boolean;
}) {
  const photo = specialityPhotos[specialty.icon][compact ? "card" : "overview"];
  const Icon = iconMap[specialty.icon];
  return (
    <article className="group flex min-h-60 flex-col overflow-hidden rounded-3xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <img
          src={photo.src}
          alt={photo.alt}
          className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
            compact ? "aspect-[16/10]" : "aspect-[16/8]"
          }`}
          loading="lazy"
        />
        <span className="absolute bottom-2 left-2 rounded-full bg-white px-2 py-1 text-xs font-semibold">
          Illustrative
        </span>
      </div>
      <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <h3 className="mt-5 text-xl font-bold">{specialty.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{specialty.short}</p>
      <Link
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-hospital-blue transition-colors group-hover:text-primary"
        params={{ speciality: specialty.slug }}
        to="/specialities/$speciality"
      >
        Learn more{" "}
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}

export function SpecialtyGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${compact ? "lg:grid-cols-4" : "lg:grid-cols-2"}`}>
      {specialties.map((specialty) => (
        <SpecialtyCard key={specialty.slug} specialty={specialty} compact={compact} />
      ))}
    </div>
  );
}

export function ContactBand() {
  return (
    <section className="bg-hospital-blue text-primary-foreground">
      <div className="page-wrap grid gap-5 py-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:py-9">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground/75">
            Here when you need us
          </p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Emergency services available</h2>
          <p className="mt-2 text-sm text-primary-foreground/80">
            Call the hospital directly for urgent concerns or to ask about services.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="secondary">
            <a href={hospital.phoneLink}>
              <Phone aria-hidden="true" /> Call {hospital.phone}
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <a href={hospital.whatsapp} rel="noreferrer" target="_blank">
              WhatsApp <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function AppointmentSection({
  compact = false,
  initialSpeciality = "",
}: {
  compact?: boolean;
  initialSpeciality?: string;
}) {
  return (
    <section className="bg-secondary/50">
      <div
        className={`page-wrap section-space grid items-start gap-6 lg:gap-8 ${compact ? "lg:grid-cols-[0.8fr_1.2fr]" : "lg:grid-cols-[0.9fr_1.1fr]"}`}
      >
        <div className="lg:py-4">
          <Eyebrow>Appointments & enquiries</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Start with a conversation.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            Tell us what you need, and our team can help with your enquiry. A WhatsApp message is
            not a confirmed appointment.
          </p>
          <a
            className="mt-6 inline-flex items-center gap-2 font-bold text-hospital-blue"
            href={hospital.phoneLink}
          >
            <Phone aria-hidden="true" className="size-4" /> {hospital.phone}
          </a>
          {!compact && (
            <figure className="mt-7">
              <img
                src={appointmentImage}
                alt="Health worker speaking with a patient at an appointment desk"
                className="aspect-video w-full rounded-2xl object-cover"
                loading="lazy"
              />
              <figcaption className="figure-note">Illustrative image</figcaption>
            </figure>
          )}
        </div>
        <div className="surface">
          <EnquiryForm
            compact={compact}
            initialSpeciality={initialSpeciality}
            key={initialSpeciality}
          />
        </div>
      </div>
    </section>
  );
}

export function HomePageContent({
  afterSpecialities,
  afterJourney,
  afterAppointment,
}: {
  afterSpecialities: ReactNode;
  afterJourney: ReactNode;
  afterAppointment: ReactNode;
}) {
  return (
    <>
      <section aria-labelledby="home-hero-title" className="bg-hospital-blue">
        <h1 id="home-hero-title" className="sr-only">
          Care Speciality Hospital in Chakan, Pune
        </h1>
        <div className="relative">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileHeroImage} />
            <img
              alt="Care Speciality Hospital building in Chakan, Pune"
              className="block h-auto w-full"
              fetchPriority="high"
              src={heroImage}
              srcSet={`${mobileHeroImage} 1008w, ${heroImage} 2012w`}
              sizes="100vw"
              width={2012}
              height={782}
            />
          </picture>
          <Link
            to="/appointment"
            aria-label="Make an enquiry"
            className="absolute left-[4.8%] top-[81%] hidden h-[8.8%] w-[14.4%] rounded-xl focus-visible:outline-white md:block"
          />
          <a
            href={hospital.phoneLink}
            aria-label="Call the hospital"
            className="absolute left-[20.9%] top-[81%] hidden h-[8.8%] w-[15.2%] rounded-xl focus-visible:outline-white md:block"
          />
        </div>
        <div className="flex flex-wrap justify-center gap-3 px-4 py-4 md:hidden">
          <Button asChild variant="secondary">
            <Link to="/appointment">Make an enquiry</Link>
          </Button>
          <Button asChild variant="secondary">
            <a href={hospital.phoneLink}>Call the hospital</a>
          </Button>
        </div>
      </section>

      <section className="page-wrap section-space grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
        <div className="relative pb-7 pr-7">
          <img
            alt="ICU room with two beds separated by blue privacy curtains"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
            loading="lazy"
            decoding="async"
            src={icuRoom}
            srcSet={`${mobileIcuRoom} 640w, ${icuRoom} 1000w`}
            sizes="(min-width: 1024px) 48vw, 90vw"
            width={1000}
            height={750}
          />
          <div className="absolute bottom-0 right-0 max-w-[235px] rounded-2xl border border-border bg-background p-4 sm:p-5">
            <p className="text-3xl font-extrabold text-primary">{hospital.beds}</p>
            <p className="mt-1 text-sm font-semibold">beds at Care Speciality Hospital</p>
          </div>
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 -z-10 size-20 -translate-x-3 -translate-y-3 border-l-2 border-t-2 border-hospital-orange"
          />
        </div>
        <div>
          <Eyebrow>Care close to home</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
            Multispeciality care in Medankarwadi, Chakan
          </h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            {hospital.name} is a {hospital.beds}-bed hospital in Medankarwadi, Chakan, established
            in {hospital.established}. We offer general medicine, paediatrics, surgery,
            orthopaedics, industrial trauma care and emergency services.
          </p>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            For details about services, availability or your visit, speak directly with the hospital
            team.
          </p>
          <Button
            asChild
            className="group mt-7 h-12 gap-4 rounded-full pl-5 pr-2 font-semibold shadow-md"
          >
            <Link to="/about">
              About the hospital
              <span className="grid size-8 place-items-center rounded-full bg-white/20 transition-colors group-hover:bg-white/30">
                <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          </Button>
        </div>
      </section>

      <section className="bg-secondary/50" id="services">
        <div className="page-wrap section-space">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <Eyebrow>Our services</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Care for your next step.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Explore the services currently offered. Contact us to ask about availability and
                details.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-2 text-sm font-bold text-hospital-blue"
              to="/specialities"
            >
              All specialities <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-6">
            <SpecialtyGrid compact />
          </div>
        </div>
      </section>

      {afterSpecialities}
      <section className="page-wrap section-space grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div>
          <Eyebrow>A familiar first step</Eyebrow>
          <h2 className="mt-4 max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
            Connect with us, your way.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Questions about visiting? Contact the hospital to ask about services and what to expect.
            We’ll help you find the right next step.
          </p>
          <div className="mt-8 space-y-5">
            {[
              ["01", "Contact the hospital", "Call or send a WhatsApp enquiry."],
              ["02", "Ask about a visit", "Share your service and date preference."],
              ["03", "Receive care", "The hospital team can confirm next steps with you."],
            ].map(([number, title, detail]) => (
              <div className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4" key={number}>
                <span className="flex size-11 items-center justify-center border border-primary/30 text-sm font-bold text-primary">
                  {number}
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-hospital-blue"
            to="/patient-information"
          >
            Patient information <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="relative">
          <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold">
            Illustrative image
          </span>
          <img
            alt="Receptionist handing an appointment slip to a patient"
            className="aspect-[5/4] w-full rounded-3xl object-cover"
            loading="lazy"
            src={journeyImage}
          />
          <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-start gap-3 border border-border bg-background p-4 sm:bottom-6 sm:left-6 sm:p-5">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Clock3 aria-hidden="true" className="size-4" />
            </span>
            <div>
              <strong className="block text-sm">Emergency services</strong>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                Call for urgent concerns and service enquiries.
              </span>
            </div>
          </div>
        </div>
      </section>

      {afterJourney}
      <ContactBand />
      <AppointmentSection compact />
      {afterAppointment}
    </>
  );
}

const hospitalSpaces = [
  { title: "Hospital rooms", image: roomImage, alt: "Private room with a single hospital bed" },
  { title: "Reception area", image: receptionImage, alt: "Hospital waiting area with chairs" },
  { title: "Patient wards", image: wardImage, alt: "Shared ward with hospital beds" },
  {
    title: "Consultation areas",
    image: consultationImage,
    alt: "Clinic with a desk and examination couch",
  },
];

const facilityPhotos = [
  { image: hospitalRoom, alt: "Patient bed with a turquoise mattress" },
  { image: hospitalReception, alt: "Reception desk beneath the hospital logo" },
  { image: hospitalWard, alt: "Two patient beds beside a privacy curtain" },
  { image: hospitalConsultationRoom, alt: "Consultation desks and chairs" },
];

export function FacilityPlaceholderList({ full = false }: { full?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {hospitalSpaces.map(({ title, image, alt }, index) => {
        const photo = (full && facilityPhotos[index]) || { image, alt };
        return (
          <article
            className={
              full
                ? "group overflow-hidden border border-border bg-white"
                : "overflow-hidden rounded-3xl border border-border bg-white"
            }
            key={title}
          >
            <div className="overflow-hidden">
              <img
                alt={photo.alt}
                className={
                  full
                    ? "aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                    : "aspect-[4/3] w-full object-cover"
                }
                loading="lazy"
                decoding="async"
                src={photo.image}
              />
            </div>
            <div className="px-5 py-4">
              <h3 className="font-bold">{title}</h3>
              {!full && <p className="mt-1 text-sm text-muted-foreground">Illustrative image</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function VisitFacts() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(
        [
          [BedDouble, "Hospital capacity", `${hospital.beds} beds`],
          [Clock3, "Emergency services", "Available"],
          [MapPin, "Location", "Chakan, Medankarwadi, Pune"],
          [Check, "Established", hospital.established],
        ] as const
      ).map(([Icon, title, detail]) => (
        <div
          className="flex items-start gap-3 border border-border bg-background p-5"
          key={String(title)}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Icon aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-muted-foreground">{String(title)}</p>
            <p className="mt-1 text-sm font-bold">{String(detail)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
