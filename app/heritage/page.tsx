import type { Metadata } from "next";
import { GalleryBentoSection } from "@/components/gallery/GalleryBentoSection";
import { HeritageOdysseySection } from "@/components/heritage/HeritageOdysseySection";
import { HeritagePillarsSection } from "@/components/heritage/HeritagePillarsSection";

export const metadata: Metadata = {
  title: "Heritage",
};

export default function HeritagePage() {
  return (
    <>
      <HeritageOdysseySection />
      <GalleryBentoSection
        variant="heritage"
        titleAs="h2"
        titleId="heritage-gallery-heading"
      />
      <HeritagePillarsSection />
    </>
  );
}
