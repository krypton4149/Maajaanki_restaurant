import Image from "next/image";

const PHONE_DISPLAY = "099276 66666";
const PHONE_TEL = "+919927666666";
const EMAIL = "contact@maajaanki.com";
const ADDRESS =
  "Etah road near tiwariya Chauraha shikohabad";

const whatsappHref = "https://wa.me/916399984075";

function IconWhatsApp() {
  return (
    <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconPhone({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function IconMapPin({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconFlower({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 8c-1-2-3-3-5-2-1 2 0 4 2 5M12 8c1-2 3-3 5-2 1 2 0 4-2 5M12 8v14M12 16c-2 1-2 3-1 4 2 0 3-2 3-4M12 16c2 1 2 3 1 4-2 0-3-2-3-4" />
    </svg>
  );
}

const iconCircle =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ece6dc] text-brand-dark sm:h-11 sm:w-11";

export function ContactHeroSection() {
  return (
    <section
      className="relative overflow-x-hidden bg-brand-bg"
      aria-labelledby="contact-heading"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:items-stretch lg:gap-0">
        <div className="flex flex-col justify-center px-6 py-16 md:px-10 md:py-20 lg:px-12 lg:py-24 xl:pl-16">
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            <h1
              id="contact-heading"
              className="font-serif text-[1.85rem] font-bold leading-tight tracking-tight text-brand-dark sm:text-[2.1rem] md:text-[2.35rem] lg:text-[2.5rem]"
            >
              Let&apos;s start a conversation.
            </h1>
            <p className="mt-6 font-sans text-[0.95rem] leading-relaxed text-brand-nav md:text-base">
              Whether you&apos;re planning an intimate dinner or a grand
              celebration, our doors are always open. Experience the heritage of
              ancestral culinary wisdom.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
              <a
                href={`tel:${PHONE_TEL}`}
                className="group rounded-xl border border-black/[0.06] bg-white/80 p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className={iconCircle}>
                    <IconPhone className="h-4 w-4 sm:h-[1.05rem] sm:w-[1.05rem]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-brand-nav/75">
                      Call us
                    </p>
                    <p className="mt-1.5 font-sans text-[0.95rem] font-medium leading-snug tracking-wide text-brand-dark sm:text-base">
                      {PHONE_DISPLAY}
                    </p>
                    <p className="mt-1 font-sans text-[11px] leading-snug text-brand-nav/85">
                      Daily: 11:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="group rounded-xl border border-black/[0.06] bg-white/80 p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className={iconCircle}>
                    <IconMail className="h-4 w-4 sm:h-[1.05rem] sm:w-[1.05rem]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-brand-nav/75">
                      Email
                    </p>
                    <p className="mt-1.5 break-words font-sans text-[0.95rem] font-medium leading-snug text-brand-dark sm:text-base">
                      {EMAIL}
                    </p>
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-sm sm:mt-4 sm:p-5">
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dfe8e0] text-brand-dark sm:h-11 sm:w-11">
                  <IconMapPin className="h-4 w-4 sm:h-[1.05rem] sm:w-[1.05rem]" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-brand-nav/75">
                    Visit us
                  </p>
                  <p className="mt-1.5 font-sans text-[0.95rem] font-normal leading-relaxed text-brand-dark sm:text-base">
                    {ADDRESS}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-12 flex items-center justify-center gap-4 md:mt-14"
              aria-hidden
            >
              <span className="h-px w-12 bg-black/[0.12] md:w-16" />
              <IconFlower className="h-6 w-6 text-menu-copper md:h-7 md:w-7" />
              <span className="h-px w-12 bg-black/[0.12] md:w-16" />
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center px-6 md:px-12 lg:h-auto lg:min-h-[min(92vh,960px)] lg:items-center lg:justify-end lg:px-0 lg:pl-6 lg:pr-2 xl:pr-3 2xl:pr-[max(0.5rem,calc((100vw-80rem)/2+0.25rem))]">
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl shadow-[0_28px_70px_-24px_rgba(0,0,0,0.35)] sm:max-w-xl sm:rounded-3xl md:max-w-2xl lg:mx-0 lg:max-w-[min(560px,49vw)] xl:max-w-[min(640px,51vw)] min-h-[min(78vh,640px)] sm:min-h-[min(82vh,720px)] lg:min-h-[min(88vh,840px)] lg:w-full">
            <Image
              src="/images/Gallery2.png"
              alt="Maa Jaanki — entrance and interiors"
              fill
              className="object-cover object-center"
              sizes="(min-width: 1536px) 640px, (min-width: 1280px) 51vw, (min-width: 1024px) 49vw, (min-width: 768px) 85vw, 100vw"
              priority
            />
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
