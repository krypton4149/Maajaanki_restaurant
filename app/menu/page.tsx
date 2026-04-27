import type { Metadata } from "next";
import Image from "next/image";
import { MenuHeritageSection } from "@/components/menu/MenuHeritageSection";
import { MenuHeroSection } from "@/components/menu/MenuHeroSection";
import { MenuSignaturePaletteSection } from "@/components/menu/MenuSignaturePaletteSection";

export const metadata: Metadata = {
  title: "Menu",
};

export default function MenuPage() {
  return (
    <>
      <MenuHeroSection />
      <MenuHeritageSection />
      <MenuSignaturePaletteSection />
      <section id="restaurant-menu" className="w-full bg-brand-bg p-0">
        <Image
          src="/images/Menu.png"
          alt=""
          width={2400}
          height={3200}
          className="block h-auto w-full max-w-none"
          sizes="100vw"
          style={{ width: "100%", height: "auto" }}
        />
      </section>
    </>
  );
}
