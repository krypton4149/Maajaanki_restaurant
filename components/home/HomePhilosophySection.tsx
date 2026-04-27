import Image from "next/image";

const philosophyImage = "/images/home1.png";

export function HomePhilosophySection() {
  return (
    <section
      className="bg-brand-bg px-6 py-20 md:px-12 md:py-28 lg:py-32"
      aria-labelledby="home-philosophy-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex justify-center md:mb-14" aria-hidden>
          <div className="h-14 w-px bg-menu-copper md:h-16" />
        </div>

        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="relative min-w-0 w-full max-w-md justify-self-center md:max-w-lg lg:max-w-none lg:justify-self-start">
            <div className="relative aspect-[3/4] w-full min-w-0 overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.25)] lg:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.28)]">
              <Image
                src={philosophyImage}
                alt="Maa Jaanki — purity and tradition"
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 42vw, (min-width: 768px) 60vw, 100vw"
                priority
              />
              <div
                className="pointer-events-none absolute bottom-0 left-0 z-10 h-20 w-20 border-b-2 border-l-2 border-menu-copper md:h-24 md:w-24"
                aria-hidden
              />
            </div>
          </div>

          <div className="min-w-0">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-menu-copper md:text-xs">
              Our philosophy
            </p>
            <h2
              id="home-philosophy-heading"
              className="mt-4 font-serif text-2xl font-semibold leading-snug text-brand-dark md:text-3xl lg:text-[2.1rem]"
            >
              A Commitment to Purity and Tradition
            </h2>
            <div className="mt-6 space-y-5 font-sans text-sm leading-relaxed text-brand-nav md:text-base">
              <p>
                At Maa Jaanki, we believe that true flavor begins with the
                integrity of ingredients. Our kitchen is a temple of tradition,
                where stone-ground spices meet farm-to-table freshness.
              </p>
              <p>
                Every dish is a narrative of heritage, crafted with the same
                patience and devotion that has defined Indian culinary arts for
                generations. We strip away the unnecessary to reveal the soul of
                the recipe.
              </p>
            </div>

            <div className="mt-10 border-t border-black/10 pt-8 md:mt-12 md:pt-10">
              <div className="grid grid-cols-2 gap-8 md:gap-12">
                <div>
                  <p className="font-serif text-2xl font-bold text-brand-dark md:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-brand-nav/80">
                    Organic spices
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-brand-dark md:text-3xl">
                    Heritage
                  </p>
                  <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-brand-nav/80">
                    Family recipes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
