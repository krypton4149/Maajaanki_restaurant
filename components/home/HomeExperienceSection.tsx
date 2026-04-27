import Image from "next/image";
import Link from "next/link";

type CardProps = {
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
  className: string;
};

function ExperienceCard({ title, subtitle, image, alt, className }: CardProps) {
  return (
    <article
      className={`group relative min-h-[220px] overflow-hidden rounded-xl ${className}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 lg:p-8">
        <h3 className="font-serif text-xl font-bold text-white md:text-2xl">
          {title}
        </h3>
        {subtitle ? (
          <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-white/85">
            {subtitle}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function HomeExperienceSection() {
  return (
    <section
      className="bg-footer-bg px-6 py-20 md:px-12 md:py-28 lg:py-32"
      aria-labelledby="home-experience-heading"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="home-experience-heading"
            className="font-serif text-2xl font-semibold leading-tight text-brand-bg md:text-3xl lg:text-[2.15rem]"
          >
            The Maa Jaanki Experience
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-white/75 md:text-base">
            Curated moments designed to engage all senses, from the tactile warmth
            of copper to the aroma of slow-cooked delicacies.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-12 md:gap-5 lg:mt-16">
          <ExperienceCard
            className="md:col-span-8 md:row-span-1 md:min-h-[280px] lg:min-h-[340px]"
            title="The Dining Room"
            subtitle="An atmosphere of refined tranquility."
            image="/images/dinne.png"
            alt="Dining room with warm lighting and green panelling"
          />
          <ExperienceCard
            className="md:col-span-4 md:min-h-[240px] lg:min-h-[280px]"
            title="Signature Sweets"
            image="/images/Sweet.png"
            alt="Signature sweets"
          />
          <ExperienceCard
            className="md:col-span-4 md:min-h-[240px] lg:min-h-[260px]"
            title="Botanical Bar"
            image="/images/Botanic.png"
            alt="Botanical bar cocktails and garnishes"
          />
          <ExperienceCard
            className="md:col-span-8 md:min-h-[280px] lg:min-h-[340px]"
            title="The Open Kitchen"
            subtitle="Where tradition meets the heat of the flame."
            image="/images/KITCHEN.png"
            alt="Open kitchen at Maa Jaanki"
          />
        </div>

        <p className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex font-sans text-xs font-semibold uppercase tracking-[0.2em] text-footer-gold underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            View full gallery
          </Link>
        </p>
      </div>
    </section>
  );
}
