import Image from "next/image";

export function ReservationsExperienceSection() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="min-w-0">
          <h1 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-brand-dark sm:text-[1.65rem] md:text-3xl lg:text-[2.1rem]">
            Personalized dining experiences
          </h1>
          <p className="mt-6 font-sans text-sm leading-relaxed text-brand-nav md:text-base">
            At Maa Jaanki, we believe every table tells a story. To ensure your
            evening is tailored to your preferences, we handle all reservations
            through direct, personal communication.
          </p>
          <div className="mt-10 md:mt-12">
            <div className="h-px w-12 bg-menu-copper md:w-14" aria-hidden />
            <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-menu-copper md:text-[11px]">
              Heritage modernism
            </p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl shadow-[0_28px_70px_-24px_rgba(0,0,0,0.3)] sm:max-w-lg sm:rounded-3xl lg:mx-0 lg:max-w-none lg:aspect-[3/4]">
          <Image
            src="/images/dinne.png"
            alt="Dining room at Maa Jaanki — warm lighting and banquettes"
            fill
            className="object-cover object-center"
            sizes="(min-width: 1024px) 45vw, 90vw"
            priority
          />
          <div className="absolute bottom-5 left-5 max-w-[min(100%,280px)] bg-primary px-5 py-4 shadow-lg md:bottom-7 md:left-7 md:px-6 md:py-5">
            <p className="font-serif text-sm italic leading-relaxed text-white md:text-base">
              &ldquo;A seat at our table is a guest in our home.&rdquo;
            </p>
            <p className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white/75">
              — The Maa Jaanki philosophy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
