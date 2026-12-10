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
    role: "Hospital Owner & Physician",
    service: "Medicine",
    qualifications:
      "MD (General Physician), PGDEMS, DIHM (Ruby Hall Clinic, Pune), Fellow in Internal Medicine",
    experience: "10 years of experience",
    schedule: "Contact the hospital for current consultation times",
  },
] as const;

// Roster transcribed from the hospital's handwritten list. Confirm spellings and
// degree wording with the hospital before publishing.
export const doctorDirectory = [
  { name: "Dr Vishal Birdawde", service: "General Surgery", qualifications: "MBBS, MS" },
  { name: "Dr Yogesh Yelwande", service: "Surgery", qualifications: "BAMS, MS" },
  { name: "Dr Mayur Unde", service: "Proctology", qualifications: "BAMS, MS" },
  {
    name: "Dr Pritam Titar",
    service: "Cardiology",
    qualifications: "MBBS, MD (Medicine), DM (Cardiology)",
  },
  {
    name: "Dr Abhijeet Ghangale",
    service: "Neurosurgery",
    qualifications: "MBBS, MS (Neurosurgery)",
  },
  { name: "Dr Shashikant Saule", service: "Diabetology", qualifications: "MBBS, D. Diab" },
  { name: "Dr Lemle S.", service: "Anaesthesia", qualifications: "MBBS, DA" },
  { name: "Dr Kiran Nandhekar", service: "Gynaecology", qualifications: "MBBS, DGO" },
  { name: "Dr Sachinkumar Aiwale", service: "Orthopaedics", qualifications: "MBBS, MS (Ortho)" },
] as const;

export const specialties = [
  {
    slug: "maternity-care",
    name: "Maternity care",
    short: "Thoughtful care for mothers and families.",
    detail:
      "If you are looking for maternity care in Chakan, call Care Speciality Hospital to ask about pregnancy checkups, antenatal consultations and current availability.",
    searchTitle: "Maternity Care in Chakan",
    icon: "maternity",
  },
  {
    slug: "general-healthcare",
    name: "General healthcare",
    short: "Accessible healthcare for your everyday needs.",
    detail:
      "Ask Care Speciality Hospital in Chakan about general medicine consultations for a new health concern or a follow-up visit.",
    searchTitle: "General Medicine in Chakan",
    icon: "health",
  },
  {
    slug: "trauma-care",
    name: "Trauma care",
    short: "Industrial trauma care and emergency services are available.",
    detail:
      "Care Speciality Hospital in Medankarwadi, Chakan provides industrial trauma care and emergency services. Call the hospital directly for urgent concerns.",
    searchTitle: "Industrial Trauma Care in Chakan",
    icon: "trauma",
  },
  {
    slug: "outpatient-care",
    name: "OPD",
    short: "Reach out to enquire about an outpatient visit.",
    detail:
      "Find out about outpatient consultations at Care Speciality Hospital in Chakan. Call to check OPD timings and current doctor availability before your visit.",
    searchTitle: "OPD Consultations in Chakan",
    icon: "opd",
  },
] as const;

export const mainNavigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Facilities", to: "/facilities" },
  { label: "Doctors", to: "/doctors" },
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
    title: "ICU, Emergency Services & Facilities in Chakan | Care Speciality Hospital",
    description:
      "Explore the ICU, emergency services, patient wards, pharmacy, laboratory and physiotherapy at Care Speciality Hospital in Medankarwadi, Chakan.",
  },
  appointment: {
    title: "Appointment Enquiry in Chakan | Care Speciality Hospital",
    description:
      "Send an appointment enquiry to Care Speciality Hospital in Chakan, Pune via WhatsApp. The hospital team will confirm consultation availability.",
  },
  patientInfo: {
    title: "Plan Your Hospital Visit in Chakan | Care Speciality Hospital",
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
    title: "Contact & Directions | Care Speciality Hospital, Medankarwadi, Chakan",
    description: `Call Care Speciality Hospital at ${hospital.phone} or ${hospital.alternatePhone}. Find us at ${hospital.location}.`,
  },
  privacy: {
    title: "Privacy Policy | Care Speciality Hospital",
    description:
      "Privacy information for the Care Speciality Hospital website, including what happens when you send an enquiry through WhatsApp.",
  },
} as const;
