import type { Metadata } from "next";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactMessageSection } from "@/components/contact/ContactMessageSection";

export const metadata: Metadata = {
  title: "Contact & Reservations",
  description:
    "Reach Maa Jaanki for reservations, events, and directions — phone, email, and visit us in Shikohabad.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactMessageSection />
    </>
  );
}
