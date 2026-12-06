import { HomeAppointmentPopup } from "@/components/home-appointment-popup";
import { HomePageContent } from "@/components/hospital-sections";
import { HomeFacilitiesAndDoctors, HomeGallery, HomeLocation } from "@/components/home-extras";
import { HomeReviews } from "@/components/home-reviews";

export function HomePage() {
  return (
    <>
      <HomePageContent
        afterSpecialities={<HomeFacilitiesAndDoctors />}
        afterJourney={<HomeGallery />}
        afterAppointment={<HomeLocation />}
      />
      <HomeReviews />
      <HomeAppointmentPopup />
    </>
  );
}
