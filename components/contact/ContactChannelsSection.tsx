import { GalleryUtensilDivider } from "@/components/gallery/GalleryMasonryLayouts";

const WHATSAPP_HREF = "https://wa.me/916399984075";
const PHONE_DISPLAY = "099276 66666";
const PHONE_TEL = "+919927666666";

function IconWhatsAppTile() {
  return (
    <svg
      className="h-6 w-6 text-white"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconPhoneTile() {
  return (
    <svg
      className="h-6 w-6 text-white"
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

export function ContactChannelsSection() {
  return (
    <section
      className="border-t border-black/[0.06] bg-brand-bg px-6 py-14 md:px-10 md:py-16"
      aria-labelledby="contact-channels-heading"
    >
      <h2 id="contact-channels-heading" className="sr-only">
        Contact channels
      </h2>
      <div className="mx-auto max-w-7xl">
        <GalleryUtensilDivider />

        <div className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-2 md:gap-6 lg:gap-8">
          <article className="flex flex-col rounded-2xl border border-black/[0.06] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary sm:h-12 sm:w-12">
              <IconWhatsAppTile />
            </div>
            <h3 className="mt-4 font-serif text-lg font-semibold text-brand-dark md:text-xl">
              Inquire via WhatsApp
            </h3>
            <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-brand-nav">
              For real-time availability and group booking inquiries, message our
              team directly. We aim to respond as soon as we can during service
              hours.
            </p>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center bg-primary px-5 py-3 font-serif text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90 sm:w-auto sm:self-start sm:px-8"
            >
              Connect on WhatsApp
            </a>
          </article>

          <article className="flex flex-col rounded-2xl border border-black/[0.06] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-menu-copper sm:h-12 sm:w-12">
              <IconPhoneTile />
            </div>
            <h3 className="mt-4 font-serif text-lg font-semibold text-brand-dark md:text-xl">
              Direct line
            </h3>
            <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-brand-nav">
              Speak with us for special requests, dietary requirements, or private
              dining arrangements.
            </p>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-6 inline-flex w-full items-center justify-center border border-menu-copper bg-transparent px-5 py-3 font-serif text-[11px] font-semibold uppercase tracking-[0.16em] text-menu-copper transition-colors hover:bg-menu-copper/10 sm:w-auto sm:self-start sm:px-8"
            >
              Call {PHONE_DISPLAY}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
