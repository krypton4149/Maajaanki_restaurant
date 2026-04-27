type LegalSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="border-t border-black/[0.06] pt-10 first:border-t-0 first:pt-0">
      <h2 className="font-serif text-lg font-semibold text-brand-dark md:text-xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 font-sans text-sm leading-relaxed text-brand-nav [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_a]:decoration-primary/40 [&_strong]:font-semibold [&_strong]:text-brand-dark [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
