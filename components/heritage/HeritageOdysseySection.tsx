import Image from "next/image";
import Link from "next/link";

function IconUtensils({ large }: { large?: boolean }) {
  return (
    <svg
      className={
        large
          ? "h-9 w-9 text-menu-copper md:h-10 md:w-10"
          : "h-8 w-8 text-menu-copper md:h-9 md:w-9"
      }
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M8 3v17M8 3a2 2 0 012 2v4a2 2 0 01-2 2M8 3a2 2 0 00-2 2v4a2 2 0 002 2" />
      <path d="M16 4v3a3 3 0 006 0V4M19 7v13" />
    </svg>
  );
}

export function HeritageOdysseySection() {
  return (
    <section
      id="heritage"
      className="overflow-x-hidden bg-brand-bg px-0 py-24 md:py-28 lg:py-32"
      aria-labelledby="heritage-odyssey-heading"
    >
      {/* — Odyssey: text padded; image narrower with rounded frame, aligned end on lg — */}
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:items-stretch lg:gap-0">
        <div className="min-w-0 px-6 md:px-12 lg:flex lg:items-center lg:py-10 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-10 xl:pr-14">
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-menu-copper md:text-xs">
              Established 1948
            </p>
            <h1
              id="heritage-odyssey-heading"
              className="mt-5 text-[1.85rem] leading-[1.15] tracking-tight text-brand-dark sm:text-[2.15rem] md:text-[2.4rem] lg:text-[2.65rem]"
            >
              <span className="font-sans font-bold">An Ancestral Culinary</span>{" "}
              <span className="font-serif font-semibold italic">Odyssey.</span>
            </h1>
            <p className="mt-7 max-w-xl font-sans text-[0.95rem] font-normal leading-relaxed text-brand-nav md:text-base">
              Founded on the recipes of our matriarch, Maa Jaanki, we preserve the
              soul of Mithila through fire, clay, and time-honored traditions.
            </p>
            <div className="mt-12">
              <div className="h-px w-12 bg-menu-copper md:w-14" aria-hidden />
              <Link
                href="#heritage-gallery-heading"
                className="mt-3 inline-block font-serif text-base italic text-brand-dark underline-offset-[6px] transition-colors hover:text-menu-copper md:text-lg"
              >
                Discover our roots
              </Link>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center px-6 md:px-12 lg:h-auto lg:min-h-[min(92vh,960px)] lg:items-center lg:justify-end lg:px-0 lg:pl-6 lg:pr-2 xl:pr-3 2xl:pr-[max(0.5rem,calc((100vw-80rem)/2+0.25rem))]">
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl shadow-[0_28px_70px_-24px_rgba(0,0,0,0.35)] sm:max-w-xl sm:rounded-3xl md:max-w-2xl lg:mx-0 lg:max-w-[min(560px,49vw)] xl:max-w-[min(640px,51vw)] min-h-[min(78vh,640px)] sm:min-h-[min(82vh,720px)] lg:min-h-[min(88vh,840px)] lg:w-full">
            <Image
              src="/images/Gallery2.png"
              alt="Maa Jaanki — dining room and atmosphere"
              fill
              className="object-cover object-center"
              sizes="(min-width: 1536px) 640px, (min-width: 1280px) 51vw, (min-width: 1024px) 49vw, (min-width: 768px) 85vw, 100vw"
              priority
            />
            <div className="absolute bottom-5 left-5 max-w-[240px] border border-black/[0.06] bg-white px-5 py-4 shadow-lg md:bottom-7 md:left-7 md:px-6 md:py-5">
              <p className="font-serif text-sm italic leading-relaxed text-brand-dark md:text-base">
                “The taste of memory.”
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* — Slow fire (contained) — */}
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          id="heritage-slow-fire"
          className="scroll-mt-28 border-t border-black/10 pt-16 md:scroll-mt-32 md:pt-20 lg:pt-24"
        >
          <div className="mb-10 flex justify-center md:mb-12">
            <IconUtensils large />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            <div className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-2xl shadow-[0_20px_55px_-18px_rgba(0,0,0,0.22)] sm:rounded-3xl lg:mx-0 lg:max-w-none">
              <Image
                src="/images/gallery4.png"
                alt="Gallery moment at Maa Jaanki"
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </div>

            <div className="min-w-0">
              <h2
                className="font-serif text-[1.85rem] font-semibold leading-tight text-brand-dark sm:text-[2.1rem] md:text-[2.35rem] lg:text-[2.5rem]"
              >
                The Art of the Slow Fire
              </h2>
              <div className="mt-6 space-y-5 font-sans text-[0.95rem] leading-relaxed text-brand-nav md:text-base">
                <p>
                  Maa Jaanki didn&apos;t believe in timers. She believed in the
                  scent of the spices, the sound of the crackling wood, and the
                  deep, earthy richness of slow-cooked lentils. For seventy years,
                  her methods remained unchanged.
                </p>
                <p>
                  Today, we carry that torch. Our kitchen uses hand-beaten spices,
                  locally sourced mustard oils, and the same clay ovens that have
                  defined our flavor for generations. It is more than food; it is
                  a conversation with the past.
                </p>
              </div>
              <p className="mt-10">
                <Link
                  href="#heritage-pillars-heading"
                  className="inline-flex border border-menu-copper bg-transparent px-8 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-menu-copper transition-colors hover:bg-menu-copper/10"
                >
                  Read full story
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
