import Image from "next/image";
import { Fragment } from "react";
import type { ThaliMenuItem, ThaliMenuSection } from "./thaliMenuData";
import { thaliMenuSections } from "./thaliMenuData";

function ClayOvenBanner() {
  return (
    <div
      className="relative my-12 -mx-6 w-[calc(100%+3rem)] max-w-none overflow-hidden rounded-2xl shadow-lg md:my-14 md:-mx-10 md:w-[calc(100%+5rem)] lg:my-16"
      role="region"
      aria-label="From the clay oven"
    >
      <div className="relative aspect-[5/2] min-h-[220px] w-full sm:aspect-[16/5] sm:min-h-[260px] md:min-h-[300px] lg:aspect-[18/5] lg:min-h-[340px]">
        <Image
          src="/images/Thali.png"
          alt="Thali from the clay oven — breads, rice, and accompaniments"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" aria-hidden />
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-lg border border-footer-gold/60 bg-black/35 px-6 py-4 text-center shadow-sm backdrop-blur-[3px] sm:px-8 sm:py-5 md:max-w-xl md:px-10 md:py-6">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-footer-gold sm:text-[11px]">
            From the clay oven
          </p>
          <p className="mt-2 font-serif text-base italic text-white sm:text-lg md:text-xl">
            “The hearth is the heart of our home.”
          </p>
        </div>
      </div>
    </div>
  );
}

function DishBlock({ item }: { item: ThaliMenuItem }) {
  return (
    <div className="min-w-0">
      <div className="flex items-end gap-2">
        <span className="font-serif text-[0.95rem] font-semibold leading-snug text-brand-dark md:text-base">
          {item.name}
        </span>
        <span
          className="mb-[0.35rem] min-h-px min-w-[0.5rem] flex-1 border-b border-dotted border-black/25"
          aria-hidden
        />
        <span className="shrink-0 font-serif text-[0.95rem] font-semibold tabular-nums text-brand-dark md:text-base">
          {item.price}
        </span>
      </div>
      {item.description ? (
        <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-brand-nav md:text-sm">
          {item.description}
        </p>
      ) : null}
      {item.tags && item.tags.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-black/15 bg-white/80 px-2.5 py-0.5 font-sans text-[9px] font-medium uppercase tracking-wider text-brand-nav"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function MenuSectionBlock({ section }: { section: ThaliMenuSection }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 border-b border-black/[0.06] pb-14 last:border-0 last:pb-0 md:scroll-mt-32 md:pb-16"
    >
      <div className="mb-8 flex flex-col gap-1 border-b border-black/10 pb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <h2 className="font-serif text-lg font-semibold capitalize text-menu-copper md:text-xl">
          {section.title}
        </h2>
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-menu-copper/90 sm:text-right">
          {section.subtitle}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 md:gap-y-10 lg:gap-x-14">
        {section.items.map((item, index) => (
          <DishBlock key={`${section.id}-${index}-${item.name}`} item={item} />
        ))}
      </div>
    </section>
  );
}

export function ThaliFullMenuSection() {
  return (
    <div className="bg-[#fdf8f5]">
      <div className="mx-auto max-w-7xl px-6 py-14 md:flex md:gap-12 md:px-10 md:py-20 lg:gap-16">
        <aside className="mb-10 shrink-0 md:sticky md:top-28 md:mb-0 md:h-fit md:max-h-[calc(100vh-8rem)] md:w-44 md:overflow-y-auto lg:top-32 lg:w-52">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-brand-nav/70">
            Navigation
          </p>
          <nav className="mt-4 flex flex-row flex-wrap gap-x-4 gap-y-2 md:flex-col md:gap-1 md:pr-1">
            {thaliMenuSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="font-sans text-sm text-brand-nav transition-colors hover:text-menu-copper md:block md:rounded-md md:px-2 md:py-1.5 md:text-[0.95rem] md:hover:bg-black/[0.04]"
              >
                {s.navLabel}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          {thaliMenuSections.map((section) => (
            <Fragment key={section.id}>
              <MenuSectionBlock section={section} />
              {section.id === "thalis" ? <ClayOvenBanner /> : null}
            </Fragment>
          ))}

          <div className="mt-14 flex flex-col items-center gap-3 text-brand-nav/45 md:mt-16">
            <div
              className="flex items-center gap-2 text-[10px] text-current sm:text-xs"
              aria-hidden
            >
              <span className="h-px w-10 bg-current sm:w-12" />
              <span className="font-serif leading-none">◇</span>
              <span className="h-px w-10 bg-current sm:w-12" />
            </div>
            <p className="font-sans text-[10px] uppercase tracking-[0.28em]">
              End of menu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
