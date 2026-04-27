import Image from "next/image";

function IconWhatsApp() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconUtensils() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-menu-copper"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M11 4v16M11 4a2 2 0 012 2v5a2 2 0 01-2 2M11 4a2 2 0 00-2 2v5a2 2 0 002 2" />
      <path d="M16 4v3a3 3 0 006 0V4M19 7v13" />
    </svg>
  );
}

const whatsappHref = "https://wa.me/916399984075";

const imgThali = "/images/Thali.png";
const imgSnacks = "/images/Food2.png";
const imgDining = "/images/dinne.png";

export function MenuHeroSection() {
  return (
    <section className="border-b border-black/[0.06] bg-brand-bg px-6 py-16 md:px-12 md:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
        <div className="max-w-xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-menu-copper md:text-xs">
            Ancestral flavors
          </p>
          <h1 className="mt-4 font-serif text-[2rem] font-bold leading-[1.12] tracking-tight text-brand-dark sm:text-[2.35rem] lg:text-[2.5rem]">
            Pure Taste,
            <br />
            <span className="font-normal italic">Pure Tradition</span>
          </h1>
          <p className="mt-6 font-sans text-[0.95rem] leading-relaxed text-brand-nav md:text-base">
            Step into a sanctuary where every spice tells a story. At Maa Jaanki,
            we preserve the soul of Indian culinary heritage through slow-cooked
            masterpieces and forgotten recipes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-menu-cta px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              <IconWhatsApp />
              Contact on WhatsApp
            </a>
            <a
              href="#restaurant-menu"
              className="inline-flex items-center justify-center border border-menu-copper bg-transparent px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-menu-copper transition-colors hover:bg-menu-copper/5"
            >
              View menu
            </a>
          </div>
        </div>

        <div className="relative min-h-[420px] lg:min-h-[480px]">
          <div className="grid h-full min-h-[420px] grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-3 sm:gap-4">
            <div className="relative col-start-1 row-span-2 row-start-1 min-h-[260px] overflow-hidden rounded-lg sm:min-h-[300px]">
              <Image
                src={imgThali}
                alt="Traditional thali with rice, curries, and accompaniments"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 28vw, 45vw"
                priority
              />
            </div>

            <div className="col-start-2 row-start-1 flex flex-col justify-center rounded-lg border border-black/[0.08] bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-start gap-3">
                <IconUtensils />
                <p className="font-serif text-base font-semibold leading-snug text-brand-dark">
                  Hand-Crafted Spice Blends
                </p>
              </div>
            </div>

            <div className="relative col-start-2 row-start-2 min-h-[140px] overflow-hidden rounded-lg sm:min-h-[160px]">
              <Image
                src={imgSnacks}
                alt="Small plates and chutneys"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 22vw, 40vw"
              />
            </div>

            <div className="relative col-span-2 col-start-1 row-start-3 h-28 overflow-hidden rounded-lg sm:h-32">
              <Image
                src={imgDining}
                alt="Dining room at Maa Jaanki"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
