/** Press quote block for use inside {@link GalleryBentoSection} (same section, full inner width). */
export function GalleryPressQuoteBlock() {
  return (
    <div className="mt-8 w-full md:mt-10">
      <div className="mb-5 flex justify-center md:mb-6" aria-hidden>
        <div className="h-8 w-px bg-footer-gold md:h-10" />
      </div>
      <figure
        className="w-full bg-primary px-6 py-12 text-center shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] md:px-12 md:py-14 lg:px-16 lg:py-16"
        aria-label="Press quote: Condé Nast Traveler"
      >
        <span
          className="block font-serif text-5xl leading-none text-footer-gold md:text-6xl"
          aria-hidden
        >
          &ldquo;
        </span>
        <blockquote className="mt-5 md:mt-6">
          <p className="mx-auto max-w-4xl font-serif text-lg font-normal italic leading-relaxed text-white md:text-xl md:leading-relaxed lg:text-[1.35rem] lg:leading-relaxed">
            The atmosphere at Maa Jaanki isn&apos;t just about dining;
            it&apos;s about being transported to a different time where every
            detail is a deliberate act of hospitality.
          </p>
        </blockquote>
        <figcaption className="mt-8 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-footer-gold md:mt-10 md:text-[11px]">
          — Condé Nast Traveler
        </figcaption>
      </figure>
    </div>
  );
}
