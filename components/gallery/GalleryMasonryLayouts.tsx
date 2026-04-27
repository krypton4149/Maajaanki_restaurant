import Image from "next/image";
import Link from "next/link";

function GalleryEnquireButton() {
  return (
    <Link
      href="/contact"
      className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-md bg-emerald-600 px-3.5 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-md transition-colors hover:bg-emerald-500 md:bottom-5 md:right-5 md:px-4 md:text-[11px]"
    >
      <svg
        className="h-3.5 w-3.5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
      Enquire now
    </Link>
  );
}

/** Top ~60% + portrait right; bottom 30% / 40% / 30% — matches gallery reference. */
export function GalleryMasonryFive() {
  const topMin = "min-h-[220px] sm:min-h-[260px] md:min-h-[300px] lg:min-h-[360px]";
  const bottomMin =
    "min-h-[200px] sm:min-h-[220px] md:min-h-[240px] lg:min-h-[280px]";

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-10 md:gap-5">
      <div
        className={`relative col-span-1 overflow-hidden md:col-span-6 md:row-start-1 ${topMin}`}
      >
        <Image
          src="/images/gallery1.png"
          alt="Maa Jaanki — dining room and atmosphere"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 60vw, 100vw"
        />
      </div>
      <div
        className={`relative col-span-1 overflow-hidden md:col-span-4 md:row-start-1 ${topMin}`}
      >
        <Image
          src="/images/Gallery2.png"
          alt="Signature dish in copper serveware"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 38vw, 100vw"
        />
        <GalleryEnquireButton />
      </div>
      <div
        className={`relative col-span-1 overflow-hidden md:col-span-3 md:row-start-2 ${bottomMin}`}
      >
        <Image
          src="/images/gallery3.png"
          alt="Small plates and appetisers"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 30vw, 100vw"
        />
      </div>
      <div
        className={`relative col-span-1 overflow-hidden md:col-span-4 md:row-start-2 ${bottomMin}`}
      >
        <Image
          src="/images/gallery4.png"
          alt="Bar and spirits"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 40vw, 100vw"
        />
      </div>
      <div
        className={`relative col-span-1 overflow-hidden md:col-span-3 md:row-start-2 ${bottomMin}`}
      >
        <Image
          src="/images/dinne.png"
          alt="Table setting and dining detail"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 30vw, 100vw"
        />
      </div>
    </div>
  );
}

/** Wide landscape + portrait column (~2:1), as in the second reference. */
export function GalleryFacadeChefRow() {
  const rowMin =
    "min-h-[240px] sm:min-h-[280px] md:min-h-[320px] lg:min-h-[400px]";

  return (
    <div className="mt-4 grid grid-cols-1 gap-4 md:mt-5 md:grid-cols-12 md:gap-5">
      <div className={`relative col-span-1 overflow-hidden md:col-span-8 ${rowMin}`}>
        <Image
          src="/images/Home.png"
          alt="Jaanki Mahal at dusk"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 66vw, 100vw"
        />
      </div>
      <div className={`relative col-span-1 overflow-hidden md:col-span-4 ${rowMin}`}>
        <Image
          src="/images/Food1.png"
          alt="Chef plating a course"
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          sizes="(min-width: 768px) 34vw, 100vw"
        />
      </div>
    </div>
  );
}

export function GalleryUtensilDivider() {
  return (
    <div
      className="flex items-center justify-center gap-4 py-10 md:gap-6 md:py-12"
      aria-hidden
    >
      <div className="h-px w-20 max-w-[100px] bg-black/[0.12] md:w-28" />
      <svg
        className="h-7 w-7 shrink-0 text-menu-copper md:h-8 md:w-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M8 3v17M8 3a2 2 0 012 2v4a2 2 0 01-2 2M8 3a2 2 0 00-2 2v4a2 2 0 002 2" />
        <path d="M16 4v3a3 3 0 006 0V4M19 7v13" />
      </svg>
      <div className="h-px w-20 max-w-[100px] bg-black/[0.12] md:w-28" />
    </div>
  );
}
