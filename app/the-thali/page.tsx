import type { Metadata } from "next";
import { ThaliFullMenuSection } from "@/components/thali/ThaliFullMenuSection";
import { ThaliHeroSection } from "@/components/thali/ThaliHeroSection";

export const metadata: Metadata = {
  title: "The Thali",
};

export default function TheThaliPage() {
  return (
    <>
      <ThaliHeroSection />
      <ThaliFullMenuSection />
    </>
  );
}
