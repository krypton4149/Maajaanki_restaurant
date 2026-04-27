import type { Metadata } from "next";
import { ContactChannelsSection } from "@/components/contact/ContactChannelsSection";
import { ContactEssentialInfoSection } from "@/components/contact/ContactEssentialInfoSection";
import { ReservationsExperienceSection } from "@/components/reservations/ReservationsExperienceSection";
import { ReservationsFormSection } from "@/components/reservations/ReservationsFormSection";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Request a table at Maa Jaanki — personalized dining and reservations through direct conversation.",
};

export default function ReservationsPage() {
  return (
    <div className="bg-brand-bg">
      <ReservationsExperienceSection />
      <ContactChannelsSection />
      <ContactEssentialInfoSection />
      <ReservationsFormSection />
    </div>
  );
}
