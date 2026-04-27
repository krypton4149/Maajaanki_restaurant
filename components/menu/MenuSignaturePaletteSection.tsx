import Image from "next/image";

function IconStar() {
  return (
    <svg
      className="mx-auto h-5 w-5 text-footer-gold"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

const dishes = [
  {
    name: "Curry",
    price: "₹320",
    description:
      "Slow-simmered gravy with whole spices and seasonal produce — ladled over rice or with warm bread on the side.",
    tags: ["Signature", "Spiced"],
    image: "/images/Dish1.png",
    alt: "Curry",
  },
  {
    name: "Pizza",
    price: "₹200",
    description:
      "Buttered pav with a rich vegetable bhaji from the tawa, finished with onion, lemon, and fresh coriander.",
    tags: ["Street-style", "Chef's special"],
    image: "/images/Dish3.png",
    alt: "Pav bhaji",
  },
  {
    name: "Paw Bhaji",
    price: "₹180",
    description:
      "Thin crust, slow-fermented dough, and toppings with bold flavour — baked until the edge chars and the cheese melts.",
    tags: ["Wood-fired", "Vegetarian"],
    image: "/images/Dish2.png",
    alt: "Pizza",
  },
  {
    name: "Platter",
    price: "₹350",
    description:
      "A chef’s selection of kebabs, tikka, crisp papad cones, and chutneys — ideal for the table to share.",
    tags: ["Platter", "Chef's special"],
    image: "/images/Food2.png",
    alt: "Appetizer platter",
  },
] as const;

export function MenuSignaturePaletteSection() {
  return (
    <section
      className="border-y border-black/[0.06] bg-menu-signature-bg px-6 py-16 md:px-12 md:py-20 lg:py-24"
      aria-labelledby="signature-palette-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <IconStar />
          <h2
            id="signature-palette-heading"
            className="mt-3 font-serif text-xl font-semibold uppercase tracking-[0.12em] text-brand-dark md:text-2xl"
          >
            The Signature Palette
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {dishes.map((dish) => (
            <li key={dish.name} className="flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral/20 shadow-sm">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-lg font-bold text-brand-dark md:text-xl">
                  {dish.name}
                </h3>
                <p className="shrink-0 font-serif text-lg font-semibold text-brand-dark md:text-xl">
                  {dish.price}
                </p>
              </div>

              <p className="mt-2 font-sans text-sm italic leading-relaxed text-brand-nav">
                {dish.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {dish.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/15 bg-white/60 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-wider text-brand-nav"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
