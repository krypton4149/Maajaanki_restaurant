import { GalleryVisualHeritageHero } from "./GalleryVisualHeritageHero";
import {
  GalleryFacadeChefRow,
  GalleryMasonryFive,
  GalleryUtensilDivider,
} from "./GalleryMasonryLayouts";
import { GalleryPressQuoteBlock } from "./GalleryPressQuoteSection";

export type GalleryBentoSectionProps = {
  /** Use `h2` when this block sits under another page `h1` (e.g. Heritage). */
  titleAs?: "h1" | "h2";
  /** Must match `aria-labelledby` on the section. */
  titleId?: string;
  /** `page`: gallery hero + category tabs. `heritage`: compact “Visual feast” header. */
  variant?: "page" | "heritage";
};

export function GalleryBentoSection({
  titleAs = "h1",
  titleId = "gallery-heading",
  variant = "page",
}: GalleryBentoSectionProps) {
  const TitleTag = titleAs;
  return (
    <section
      className={
        variant === "page"
          ? "relative border-b border-black/[0.06] px-6 pt-16 pb-20 md:px-10 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28"
          : "relative border-b border-black/[0.06] px-6 py-16 md:px-10 md:py-20 lg:py-24"
      }
      style={{
        backgroundColor: "#f7f4ee",
        backgroundImage:
          "linear-gradient(90deg, rgba(0,0,0,0.022) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.022) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
      aria-labelledby={titleId}
    >
      <div className="relative mx-auto max-w-6xl">
        {variant === "page" ? (
          <GalleryVisualHeritageHero titleAs={titleAs} titleId={titleId} />
        ) : (
          <header className="mb-12 text-center md:mb-14">
            <p className="font-serif text-[11px] font-medium uppercase tracking-[0.28em] text-menu-copper md:text-xs">
              Visual feast
            </p>
            <TitleTag
              id={titleId}
              className="mt-3 scroll-mt-28 font-serif text-3xl font-semibold text-brand-dark md:text-4xl lg:scroll-mt-32 lg:text-[2.5rem]"
            >
              The Gallery
            </TitleTag>
          </header>
        )}

        <GalleryMasonryFive />
        <GalleryFacadeChefRow />
        <GalleryUtensilDivider />
        {variant === "page" ? <GalleryPressQuoteBlock /> : null}
      </div>
    </section>
  );
}
