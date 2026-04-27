import Link from "next/link";

function IconBird() {
  return (
    <svg
      className="h-5 w-5 text-footer-gold"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M12 3c-2 3-6 4-8 7 2-1 5-1 7 0-1 2-1 4 0 6 2-2 5-3 8-3-1-3-3-6-7-10z" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg
      className="h-5 w-5 text-footer-gold"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <circle cx="12" cy="13" r="3.5" />
      <path d="M8 6h2l1-2h4l1 2h2" />
    </svg>
  );
}

function IconShare() {
  return (
    <svg
      className="h-5 w-5 text-footer-gold"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.5 10.5 14 7M8.5 13.5 14 17" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-footer-bg pb-[env(safe-area-inset-bottom,0px)] text-footer-muted">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-10 md:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 md:grid-cols-3 md:gap-10">
          <div className="sm:col-span-2 md:col-span-1">
            <p className="font-serif text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
              Maa Jaanki
            </p>
            <p className="mt-4 max-w-md font-serif text-sm italic leading-relaxed text-white/90 sm:text-base">
              A culinary legacy rooted in purity and served with ancestral grace.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4" aria-label="Social">
              <a href="#" className="transition-opacity hover:opacity-80">
                <IconBird />
              </a>
              <a
                href="https://www.instagram.com/hotel.jaanki_mahal_skb/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
                aria-label="Maa Jaanki on Instagram"
              >
                <IconCamera />
              </a>
              <a href="#" className="transition-opacity hover:opacity-80">
                <IconShare />
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-footer-gold">
              Quick links
            </h2>
            <ul className="mt-5 space-y-2.5 font-serif text-sm italic sm:space-y-3">
              <li>
                <Link href="/contact" className="hover:text-footer-gold">
                  Location
                </Link>
              </li>
              <li>
                <Link href="/heritage" className="hover:text-footer-gold">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-footer-gold">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-footer-gold">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 sm:col-span-1 md:col-span-1">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-footer-gold">
              Experience us
            </h2>
            <p className="mt-5 font-serif text-sm italic leading-relaxed sm:text-[0.95rem]">
              All days open
              <br />
              11:00 AM — 11:00 PM
            </p>
            <div className="mt-8 border border-footer-gold px-4 py-3">
              <p className="font-sans text-[10px] font-medium uppercase leading-snug tracking-[0.15em] text-footer-gold">
                Member of Relais &amp; Châteaux
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center sm:mt-12 md:mt-14">
          <p className="break-words font-serif text-xs italic leading-snug text-white/50 sm:text-sm">
            © {new Date().getFullYear()} Maa Jaanki Restaurant. An Ancestral
            Culinary Journey.
          </p>
          <p className="mt-3 break-words px-1 font-sans text-[11px] leading-snug text-white/40 sm:text-xs">
            Created by{" "}
            <a
              href="https://www.instagram.com/nextgen_digital._/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-footer-gold/90 underline-offset-2 transition-colors hover:text-footer-gold hover:underline"
            >
              Nextgen_digital Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
