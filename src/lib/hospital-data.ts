const hospitalPhone = "+91 9960060698";
const alternatePhone = "+91 8007960759";
const streetAddress = "Ganeshanand Shikshak Colony, Medankarwadi";
const hospitalPhoneDigits = hospitalPhone.replace(/\D/g, "");

export const hospital = {
  name: "Care Speciality Hospital",
  streetAddress,
  location: `${streetAddress}, Chakan, Taluka Khed, District Pune, Maharashtra, India`,
  shortLocation: "Chakan, Pune",
  beds: 25,
  established: 2018,
  phone: hospitalPhone,
  phoneLink: `tel:+${hospitalPhoneDigits}`,
  whatsapp: `https://wa.me/${hospitalPhoneDigits}`,
  alternatePhone,
  alternatePhoneLink: `tel:+${alternatePhone.replace(/\D/g, "")}`,
} as const;

export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(`${hospital.name}, ${hospital.location}`);

export const hospitalServices = [
  "General Medicine",
  "Paediatrics",
  "Surgery",
  "Orthopaedics",
  "Industrial Trauma Care",
  "Intensive Care Unit (ICU)",
  "Gynaecology",
  "Physiotherapy",
  "Pharmacy",
  "Laboratory",
  "Emergency Services",
] as const;

export const doctorProfiles = [
  {
    slug: "sachin-s-kshirsagar",
    name: "Dr Sachin S Kshirsagar",
    service: "Medicine",
    qualifications:
      "MD (General Physician), PGDEMS, DIHM (Ruby Hall Clinic, Pune), Fellow in Internal Medicine",
    experience: "10 years of experience",
    schedule: "Contact the hospital for current consultation times",
  },
] as const;

export const specialties = [
  {
    slug: "maternity-care",
    name: "Maternity care",
    short: "Thoughtful care for mothers and families.",
    detail:
      "Speak with our team about maternity care and the services currently available at Care Speciality Hospital.",
    icon: "maternity",
  },
  {
    slug: "general-healthcare",
    name: "General healthcare",
    short: "Accessible healthcare for your everyday needs.",
    detail:
      "Contact the hospital to ask about general healthcare and the right next step for your visit.",
    icon: "health",
  },
  {
    slug: "trauma-care",
    name: "Trauma care",
    short: "Industrial trauma care and emergency services are available.",
    detail:
      "For urgent concerns, call the hospital directly to speak with the team about available trauma care.",
    icon: "trauma",
  },
  {
    slug: "outpatient-care",
    name: "OPD",
    short: "Reach out to enquire about an outpatient visit.",
    detail:
      "Contact the hospital to enquire about outpatient department (OPD) visits and availability.",
    icon: "opd",
  },
] as const;

export const mainNavigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Facilities", to: "/facilities" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const pages = {
  about: {
    title: "About Care Speciality Hospital | Chakan, Pune",
    description:
      "Learn about Care Speciality Hospital in Chakan, Medankarwadi, Pune: a 25-bed multispeciality hospital established in 2018 with emergency services.",
  },
  specialties: {
    title: "Specialities | Care Speciality Hospital, Chakan",
    description:
      "Explore maternity care, general healthcare, trauma care and OPD at Care Speciality Hospital in Chakan, Pune. Contact the hospital for service details.",
  },
  facilities: {
    title: "Facilities | Care Speciality Hospital, Chakan",
    description:
      "Explore the ICU, pharmacy, laboratory, physiotherapy and other services at Care Speciality Hospital in Chakan.",
  },
  appointment: {
    title: "Appointment Enquiry | Care Speciality Hospital",
    description:
      "Send an appointment enquiry to Care Speciality Hospital in Chakan via WhatsApp. Your message is an enquiry, not a confirmed appointment.",
  },
  patientInfo: {
    title: "Patient Information | Care Speciality Hospital",
    description:
      "Contact Care Speciality Hospital in Chakan for visit information, OPD availability and patient support. Call for urgent concerns.",
  },
  gallery: {
    title: "Hospital Gallery | Care Speciality Hospital, Chakan",
    description:
      "See photos of Care Speciality Hospital in Chakan, including its facilities, team and events.",
  },
  blog: {
    title: "Health Tips & Medical Insights | Care Speciality Hospital, Chakan",
    description:
      "Read practical guides from Care Speciality Hospital, Chakan, on pregnancy checkups, joint pain and women’s health, including when to seek medical care.",
  },
  contact: {
    title: "Contact Care Speciality Hospital | Chakan, Pune",
    description: `Call Care Speciality Hospital at ${hospital.phone} or ${hospital.alternatePhone}. Find us at ${hospital.location}.`,
  },
  privacy: {
    title: "Privacy Policy | Care Speciality Hospital",
    description:
      "Privacy information for the Care Speciality Hospital website, including what happens when you send an enquiry through WhatsApp.",
  },
} as const;
