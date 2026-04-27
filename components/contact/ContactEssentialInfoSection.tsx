import Image from "next/image";

const ADDRESS =
  "Etah road near tiwariya Chauraha shikohabad";

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7Mg4IARBFGCcYOxiABBiKBTIGCAIQRRg5MgYIAxBFGDsyBggEEEUYPDIGCAUQRRg8MgYIBhBFGDwyBggHEEUYPNIBCDEwMzRqMGo3qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KSl_XCl2S3Q5MVUUe2IbaEKn&daddr=Shikohabad+Rd,+near+Tiwariya+Chauraha,+Shikohabad,+Uttar+Pradesh+283135";

function IconClock({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function IconCheck({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ContactEssentialInfoSection() {
  return (
    <section
      className="border-t border-black/[0.06] bg-brand-bg px-6 py-14 md:px-10 md:py-16 lg:py-20"
      aria-labelledby="contact-essential-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="contact-essential-heading"
          className="text-center font-serif text-xl font-semibold text-brand-dark md:text-2xl"
        >
          Essential information
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-12 md:gap-5">
          {/* Service hours — wide left */}
          <article className="relative rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-7 md:col-span-7">
            <IconClock className="absolute right-5 top-5 h-5 w-5 text-brand-nav/35 sm:right-6 sm:top-6" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper">
              Service hours
            </p>
            <h3 className="mt-2 font-serif text-base font-semibold text-brand-dark md:text-lg">
              When to join us
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="font-sans text-xs font-medium text-brand-nav/80">
                  All days
                </p>
                <p className="mt-2 font-serif text-sm text-brand-dark md:text-base">
                  11:00 AM — 11:00 PM
                </p>
                <p className="mt-3 font-sans text-xs leading-relaxed text-brand-nav">
                  Lunch and dinner served throughout the day.
                </p>
              </div>
              <div>
                <p className="font-sans text-xs font-medium text-brand-nav/80">
                  Reservations
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-brand-nav">
                  We recommend booking ahead for weekends and holidays. Walk-ins
                  welcome when tables are available.
                </p>
              </div>
            </div>
          </article>

          {/* Visit us — dark right */}
          <article className="flex flex-col justify-between rounded-2xl bg-primary p-6 sm:p-7 md:col-span-5">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-footer-gold">
                Visit us
              </p>
              <p className="mt-3 font-serif text-sm leading-relaxed text-white md:text-base">
                {ADDRESS}
              </p>
            </div>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-white underline-offset-4 transition-opacity hover:opacity-90 hover:underline"
            >
              Get directions ↗
            </a>
          </article>

          {/* Etiquette — narrow left */}
          <article className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-7 md:col-span-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper">
              Etiquette
            </p>
            <h3 className="mt-2 font-serif text-base font-semibold text-brand-dark md:text-lg">
              Dining policy
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-sm text-brand-nav">
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-menu-copper/15 text-menu-copper">
                  <IconCheck className="h-3 w-3" />
                </span>
                Smart casual dress code
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-menu-copper/15 text-menu-copper">
                  <IconCheck className="h-3 w-3" />
                </span>
                Fifteen-minute grace period for reserved tables
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-menu-copper/15 text-menu-copper">
                  <IconCheck className="h-3 w-3" />
                </span>
                Families welcome; calm dining atmosphere for all guests
              </li>
            </ul>
          </article>

          {/* Sustainably sourced — image right */}
          <article className="relative min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[260px] md:col-span-8 md:min-h-[280px]">
            <Image
              src="/images/gallery1.png"
              alt="Fresh ingredients and produce"
              fill
              className="object-cover object-center"
              sizes="(min-width: 768px) 60vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 className="font-serif text-lg font-semibold text-white md:text-xl">
                Sustainably sourced
              </h3>
              <p className="mt-2 max-w-lg font-sans text-sm leading-relaxed text-white/90">
                We work with trusted local partners wherever we can, so the
                ingredients on your plate reflect both season and care.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
