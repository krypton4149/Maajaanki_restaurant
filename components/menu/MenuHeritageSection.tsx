import Image from "next/image";
import Link from "next/link";

function IconLeaf() {
  return (
    <svg
      className="mx-auto h-8 w-8 text-menu-copper"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden
    >
      <path d="M12 22c4-4 8-10 8-16a8 8 0 00-16 0c0 6 4 12 8 16z" />
      <path d="M12 22V12M12 12c-2-3-2-7 0-10 2 3 2 7 0 10" />
    </svg>
  );
}

const imgHeritageVisual = "/images/Food1.png";

export function MenuHeritageSection() {
  return (
    <section
      className="border-b border-black/[0.06] bg-brand-bg px-6 py-16 md:px-12 md:py-20 lg:py-24"
      aria-labelledby="menu-heritage-heading"
    >
      <div className="mx-auto max-w-7xl space-y-4 md:space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
          <div className="flex flex-1 flex-col justify-between rounded-xl bg-footer-bg px-6 py-8 text-white md:px-10 md:py-10 lg:min-h-[320px]">
            <div>
              <h2
                id="menu-heritage-heading"
                className="font-serif text-2xl font-semibold leading-snug text-footer-gold md:text-[1.65rem]"
              >
                An Ancestral Culinary Journey
              </h2>
              <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-white/90 md:text-[0.95rem]">
                Maa Jaanki is more than a restaurant; it is a tribute to the
                matriarchs who defined our kitchen&apos;s soul. We use traditional
                techniques passed down through four generations, from the clay
                tandoors to the hand-ground masala pastes.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 md:mt-12">
              <div>
                <p className="font-serif text-3xl font-semibold text-footer-gold md:text-4xl">
                  40+
                </p>
                <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
                  Secret recipes
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-footer-gold md:text-4xl">
                  100%
                </p>
                <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
                  Natural ingredients
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col justify-center rounded-xl border border-black/[0.08] bg-white px-6 py-8 text-center shadow-sm md:px-8 md:py-10 lg:max-w-sm lg:py-12">
            <IconLeaf />
            <h3 className="mt-5 font-serif text-xl font-semibold text-menu-copper">
              Purity First
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-brand-nav">
              Cold-pressed oils, organic grains, and farm-to-table produce in
              every dish.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
          <div className="relative aspect-[7/5] w-full overflow-hidden rounded-xl bg-neutral lg:aspect-auto lg:h-auto lg:w-[min(100%,280px)] lg:max-w-[280px] lg:shrink-0">
            <Image
              src={imgHeritageVisual}
              alt="Heritage thali and seasonal dishes"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 280px, 100vw"
            />
          </div>

          <Link
            href="/the-thali"
            className="group flex flex-1 items-center justify-between gap-6 rounded-xl border border-black/[0.08] bg-white px-6 py-8 shadow-sm transition-colors hover:border-menu-copper/30 hover:bg-tertiary/40 md:px-8 md:py-10"
          >
            <div className="min-w-0 text-left">
              <h3 className="font-serif text-xl font-semibold text-menu-copper md:text-2xl">
                The Heritage Thali
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-brand-nav md:text-[0.95rem]">
                A curated exploration of India&apos;s regional biodiversity.
              </p>
            </div>
            <span
              className="shrink-0 font-sans text-2xl text-menu-copper transition-transform group-hover:translate-x-1 md:text-3xl"
              aria-hidden
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
