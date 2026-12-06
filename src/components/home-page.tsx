import { useEffect, useState } from "react";
import { HomePageContent } from "@/components/hospital-sections";
import { HomeFacilitiesAndDoctors, HomeGallery, HomeLocation } from "@/components/home-extras";
import { HomeReviews } from "@/components/home-reviews";

const appointmentPopupKey = "care-hospital:appointment-popup-shown";
let appointmentPopupShown = false;

export function HomePage() {
  const [Popup, setPopup] =
    useState<typeof import("@/components/home-appointment-popup").HomeAppointmentPopup>();

  useEffect(() => {
    if (appointmentPopupShown) return;
    try {
      if (sessionStorage.getItem(appointmentPopupKey)) return;
    } catch {
      // The in-memory flag also covers browsers without session storage.
    }

    let active = true;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const timer = window.setTimeout(
      async () => {
        try {
          const { HomeAppointmentPopup } = await import("@/components/home-appointment-popup");
          if (!active) return;
          appointmentPopupShown = true;
          setPopup(() => HomeAppointmentPopup);
          sessionStorage.setItem(appointmentPopupKey, "1");
        } catch {
          // The regular appointment links remain available.
        }
      },
      mobile ? 8000 : 1700,
    );

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <HomePageContent
        afterSpecialities={<HomeFacilitiesAndDoctors />}
        afterJourney={<HomeGallery />}
        afterAppointment={<HomeLocation />}
      />
      <HomeReviews />
      {Popup && <Popup />}
    </>
  );
}
