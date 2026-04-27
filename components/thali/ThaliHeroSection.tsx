import Image from "next/image";

function Ornament() {
  return (
    <div
      className="flex items-center justify-center gap-2 text-white/55"
      aria-hidden
    >
      <span className="h-px w-10 bg-current sm:w-14 md:w-20" />
      <span className="font-serif text-[10px] leading-none sm:text-xs">◇</span>
      <span className="h-px w-10 bg-current sm:w-14 md:w-20" />
    </div>
  );
}

/** Replace with a dedicated spices hero (e.g. `/images/thali-hero.png`) when available. */
const heroImage = "/images/Home.png";

export function ThaliHeroSection() {
  return (
    <section
      className="relative isolate flex min-h-[min(78svh,720px)] w-full items-center justify-center overflow-hidden"
      aria-labelledby="thali-hero-title"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
        priority
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/70"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center md:py-28">
        <p className="font-serif text-base text-white/90 md:text-lg">
          Our Culinary Heritage
        </p>

        <div className="mt-6 flex flex-col items-center gap-5 md:mt-8 md:flex-row md:justify-center md:gap-6 lg:gap-10">
          <Ornament />
          <h1
            id="thali-hero-title"
            className="text-center font-serif text-2xl font-bold uppercase tracking-[0.12em] text-white sm:text-3xl md:text-4xl md:tracking-[0.18em] lg:text-[2.65rem]"
          >
            An ancestral journey
          </h1>
          <Ornament />
        </div>
      </div>
    </section>
  );
}
