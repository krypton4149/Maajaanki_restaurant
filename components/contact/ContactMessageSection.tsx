"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

const WHATSAPP_NUMBER = "916399984075";
const WHATSAPP_MAX_CHARS = 1800;

const subjects = [
  { value: "General inquiry", label: "General inquiry" },
  { value: "Reservations", label: "Reservations" },
  { value: "Private event", label: "Private event" },
  { value: "Feedback", label: "Feedback" },
] as const;

type SubjectValue = (typeof subjects)[number]["value"];

function IconWhatsAppSmall({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function buildWhatsAppBody(
  name: string,
  email: string,
  subject: string,
  message: string,
): string {
  const lines = [
    "Hello Maa Jaanki,",
    "",
    `Name: ${name.trim() || "—"}`,
    `Email: ${email.trim() || "—"}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message.trim() || "—",
  ];
  return lines.join("\n");
}

function openWhatsAppUrl(url: string) {
  try {
    const tab = window.open(url, "_blank", "noopener,noreferrer");
    if (tab === null) {
      window.location.assign(url);
    }
  } catch {
    window.location.assign(url);
  }
}

export function ContactMessageSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<SubjectValue>("General inquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const whatsappBaseHref = `https://wa.me/${WHATSAPP_NUMBER}`;

  const canSend =
    Boolean(name.trim()) &&
    Boolean(message.trim()) &&
    buildWhatsAppBody(name, email, subject, message).length <= WHATSAPP_MAX_CHARS;

  const dispatchMessage = useCallback(() => {
    setError(null);
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!message.trim()) {
      setError("Please tell us how we can help.");
      return;
    }
    const body = buildWhatsAppBody(name, email, subject, message);
    if (body.length > WHATSAPP_MAX_CHARS) {
      setError("Message is too long. Please shorten it slightly and try again.");
      return;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    openWhatsAppUrl(url);
  }, [name, email, subject, message]);

  return (
    <section
      className="border-t border-black/[0.06] bg-brand-bg px-6 py-16 md:px-10 md:py-20 lg:py-24"
      aria-labelledby="contact-message-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start lg:gap-16 xl:gap-20">
        <div className="min-w-0">
          <div className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-sm sm:p-8 md:p-10">
            <h2
              id="contact-message-heading"
              className="font-serif text-2xl font-semibold text-brand-dark md:text-[1.65rem]"
            >
              Send a message
            </h2>
            <p className="mt-2 font-sans text-sm text-brand-nav">
              We will receive this on WhatsApp with your details filled in below.
            </p>

            <form
              className="mt-8 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                dispatchMessage();
              }}
            >
              <div>
                <label
                  htmlFor="contact-guest-name"
                  className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper"
                >
                  Guest name
                </label>
                <input
                  id="contact-guest-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full border-0 border-b border-black/20 bg-transparent py-2 font-sans text-sm text-brand-dark outline-none ring-0 placeholder:text-brand-nav/40 focus:border-menu-copper"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full border-0 border-b border-black/20 bg-transparent py-2 font-sans text-sm text-brand-dark outline-none placeholder:text-brand-nav/40 focus:border-menu-copper"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper"
                >
                  Subject
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) =>
                    setSubject(e.target.value as SubjectValue)
                  }
                  className="mt-2 w-full cursor-pointer border-0 border-b border-black/20 bg-transparent py-2 font-sans text-sm text-brand-dark outline-none focus:border-menu-copper"
                >
                  {subjects.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-body"
                  className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper"
                >
                  How can we help?
                </label>
                <textarea
                  id="contact-body"
                  name="message"
                  rows={4}
                  placeholder="Your message here…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full resize-y border-0 border-b border-black/20 bg-transparent py-2 font-sans text-sm text-brand-dark outline-none placeholder:text-brand-nav/40 focus:border-menu-copper"
                />
              </div>

              {error ? (
                <p className="font-sans text-sm text-red-700" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={dispatchMessage}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-primary px-6 py-3.5 font-serif text-xs font-semibold uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-90 sm:w-auto sm:min-w-[240px]"
                >
                  <IconWhatsAppSmall className="h-4 w-4 shrink-0 text-white" />
                  Dispatch message
                </button>
                <p className="font-sans text-xs leading-relaxed text-brand-nav">
                  <a
                    href={whatsappBaseHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-menu-copper underline-offset-2 hover:underline"
                  >
                    WhatsApp link
                  </a>
                  {canSend
                    ? " — opens a new chat with your message (or same tab if your browser blocks pop-ups)."
                    : " — fill name and message, then tap “Dispatch message”."}
                </p>
              </div>
            </form>
          </div>
        </div>

        <div className="min-w-0 lg:sticky lg:top-28">
          <div className="relative aspect-square w-full max-w-lg overflow-hidden bg-brand-dark shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] lg:max-w-none">
            <Image
              src="/images/gallery3.png"
              alt="Atmosphere at Maa Jaanki"
              fill
              className="object-cover object-center grayscale"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-primary px-4 py-4 text-center sm:px-5 sm:py-5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-menu-copper">
                Lunch hours
              </p>
              <p className="mt-2 font-serif text-sm text-white sm:text-base">
                12:00 PM – 3:30 PM
              </p>
            </div>
            <div className="bg-primary px-4 py-4 text-center sm:px-5 sm:py-5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-menu-copper">
                Dinner hours
              </p>
              <p className="mt-2 font-serif text-sm text-white sm:text-base">
                7:00 PM – 11:30 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
