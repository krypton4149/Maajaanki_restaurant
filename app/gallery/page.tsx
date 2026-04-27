import type { Metadata } from "next";
import { GalleryBentoSection } from "@/components/gallery/GalleryBentoSection";

export const metadata: Metadata = {
  title: "Gallery",
};

export default function GalleryPage() {
  return <GalleryBentoSection />;
}
