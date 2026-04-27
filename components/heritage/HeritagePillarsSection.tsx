function IconLeaf({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 20c-4.4 0-8-3.1-8-7 0-5.4 6.4-10 11-12 4.6 2 11 6.6 11 12 0 3.9-3.6 7-8 7-1.1 0-2.1-.2-3-.5" />
      <path d="M11 20v-6M11 14c-1.7-1.5-3-3.2-3-5.5C8 6 10.5 4 13 4" />
    </svg>
  );
}

function IconSparkles({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      <path d="m5.6 5.6 2.1 2.1m10.7 10.7 2.1 2.1M18.4 5.6l-2.1 2.1M5.6 18.4l2.1-2.1" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconScrollQuill({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M8 8h10M8 12h6" />
      <path d="M17.5 7.5 21 4M19 6l2.5 2.5M16 9l4-4" />
    </svg>
  );
}

const iconClass =
  "mx-auto h-9 w-9 shrink-0 text-menu-copper md:h-10 md:w-10";

const pillars = [
  {
    title: "Farm-to-Thali",
    body: "We partner with local organic farmers to ensure every spice and vegetable is at its peak of vitality.",
    Icon: IconLeaf,
  },
  {
    title: "Modern Craft",
    body: "Applying modern culinary precision to ancestral techniques for a refined, contemporary experience.",
    Icon: IconSparkles,
  },
  {
    title: "Oral History",
    body: "Our menu preserves the stories of forgotten regions and the diverse palate of the Mithila heartland.",
    Icon: IconScrollQuill,
  },
] as const;

export function HeritagePillarsSection() {
  return (
    <section
      className="bg-white px-6 py-20 md:px-10 md:py-24 lg:py-28"
      aria-labelledby="heritage-pillars-heading"
    >
      <h2
        id="heritage-pillars-heading"
        className="sr-only scroll-mt-28 lg:scroll-mt-32"
      >
        What defines our kitchen
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-3 md:gap-10 lg:gap-14">
        {pillars.map(({ title, body, Icon }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center"
          >
            <Icon className={iconClass} />
            <h3 className="mt-6 font-serif text-xl font-semibold text-menu-copper md:text-[1.35rem]">
              {title}
            </h3>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-brand-nav md:text-base">
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
