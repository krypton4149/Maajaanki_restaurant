import Image from "next/image";
import Link from "next/link";

const whatsappHref = "https://wa.me/916399984075";

function IconArrow() {
  return (
    <span className="ml-2 inline-block translate-y-px" aria-hidden>
      →
    </span>
  );
}

function IconWhatsApp() {
  return (
    <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function HomeHeroSection() {
  return (
    <section className="relative isolate min-h-[min(90svh,880px)] w-full overflow-hidden">
      <Image
        src="/images/Home.png"
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
        priority
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10 md:from-black/70 md:via-black/35 md:to-transparent"
        aria-hidden
      />

      <div className="relative flex min-h-[min(90svh,880px)] flex-col justify-center px-6 pb-20 pt-28 md:px-12 md:pb-24 md:pt-32 lg:px-16 lg:pb-28">
        <div className="max-w-xl">
          <h1 className="font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white md:text-[2.35rem] lg:text-[2.65rem]">
            <span className="text-white">Traditional Essence,</span>
            <br />
            <span className="text-secondary">Modern Precision.</span>
          </h1>
          <p className="mt-6 font-sans text-[0.95rem] leading-relaxed text-white/90 md:text-base">
            Experience the soulful flavors of ancestral recipes reimagined with
            contemporary culinary artistry in the heart of the city.
          </p>
          <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/menu"
              className="inline-flex w-full items-center justify-center bg-secondary px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90 sm:w-auto"
            >
              Explore menu
              <IconArrow />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex w-full items-center justify-center border border-white bg-transparent px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              View gallery
            </Link>
          </div>
        </div>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105 md:bottom-8 md:right-8"
        aria-label="Contact us on WhatsApp"
      >
        <IconWhatsApp />
      </a>
    </section>
  );
}
