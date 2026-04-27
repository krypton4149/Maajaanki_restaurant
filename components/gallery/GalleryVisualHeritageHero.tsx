import { GalleryPageTabs } from "./GalleryPageTabs";

type GalleryVisualHeritageHeroProps = {
  titleAs: "h1" | "h2";
  titleId: string;
};

export function GalleryVisualHeritageHero({
  titleAs,
  titleId,
}: GalleryVisualHeritageHeroProps) {
  const TitleTag = titleAs;
  return (
    <header className="mb-10 text-center md:mb-14">
      <div className="flex justify-center pb-6 md:pb-8" aria-hidden>
        <div className="h-px w-11 bg-menu-copper md:w-12" />
      </div>
      <TitleTag
        id={titleId}
        className="scroll-mt-28 font-serif text-[1.55rem] font-bold uppercase leading-tight tracking-[0.14em] text-brand-dark sm:text-3xl md:text-[2.05rem] lg:scroll-mt-32 lg:text-[2.35rem]"
      >
        The visual heritage
      </TitleTag>
      <p className="mx-auto mt-6 max-w-2xl px-2 font-serif text-sm italic leading-relaxed text-brand-nav sm:text-base md:text-lg">
        A curated glimpse into the soul of Maa Jaanki—where ancestral flavors
        meet contemporary aesthetics in a dance of light and shadow.
      </p>
      <div className="mt-10 md:mt-12">
        <GalleryPageTabs />
      </div>
    </header>
  );
}
