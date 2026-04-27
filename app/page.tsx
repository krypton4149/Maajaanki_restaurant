import { HomeExperienceSection } from "@/components/home/HomeExperienceSection";
import { HomeHeroSection } from "@/components/home/HomeHeroSection";
import { HomePhilosophySection } from "@/components/home/HomePhilosophySection";
import { HomeSectionDivider } from "@/components/home/HomeSectionDivider";

export default function Home() {
  return (
    <>
      <HomeHeroSection />
      <HomePhilosophySection />
      <HomeExperienceSection />
      <HomeSectionDivider />
    </>
  );
}
