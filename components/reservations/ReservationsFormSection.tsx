"use client";

import { useCallback, useState } from "react";

const WHATSAPP_NUMBER = "916399984075";
const WHATSAPP_MAX_CHARS = 1800;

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

function formatPreferredDate(isoDate: string): string {
  if (!isoDate.trim()) return "—";
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function buildReservationMessage(
  guests: string,
  date: string,
  time: string,
  notes: string,
): string {
  const guestLine =
    guests === "10+" ? "10+ guests" : `${guests} guest${guests === "1" ? "" : "s"}`;
  return [
    "Hello Maa Jaanki,",
    "",
    "I would like to request a table reservation.",
    "",
    `Party size: ${guestLine}`,
    `Preferred date: ${formatPreferredDate(date)}`,
    `Preferred time: ${time.trim() || "Flexible"}`,
    "",
    "Special requests:",
    notes.trim() || "—",
  ].join("\n");
}

function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconWhatsAppMark({ className }: { className?: string }) {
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

const fieldShell =
  "group rounded-xl border border-black/[0.08] bg-brand-bg/60 px-4 py-3 transition-colors focus-within:border-menu-copper/50 focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(166,124,82,0.12)]";
const fieldLabel =
  "block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-menu-copper";
const controlClass =
  "mt-1 w-full cursor-pointer border-0 bg-transparent font-sans text-sm text-brand-dark outline-none placeholder:text-brand-nav/45";

export function ReservationsFormSection() {
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(() => {
    setError(null);
    if (!date.trim()) {
      setError("Please choose a preferred date.");
      return;
    }
    const body = buildReservationMessage(guests, date, time, notes);
    if (body.length > WHATSAPP_MAX_CHARS) {
      setError(
        "Your notes are a bit long for one WhatsApp message. Please shorten special requests and try again.",
      );
      return;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    openWhatsAppUrl(url);
  }, [guests, date, time, notes]);

  return (
    <div className="mx-auto max-w-2xl border-t border-black/[0.06] px-6 pb-20 pt-14 md:px-10 md:pb-24 md:pt-16 lg:pb-28">
      <div className="relative overflow-hidden rounded-3xl border border-black/[0.07] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(11,26,19,0.35)] sm:p-8 md:p-10">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-menu-copper/0 via-menu-copper/70 to-menu-copper/0"
          aria-hidden
        />

        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-menu-copper">
          Reservations
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-brand-dark md:text-[1.65rem]">
          Request a table
        </h2>
        <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-brand-nav">
          Share your preferred details. When you send, WhatsApp opens with
          everything filled in — just tap send there to reach us directly.
        </p>

        <form
          className="mt-9 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <div className={fieldShell}>
            <label htmlFor="res-guests" className={fieldLabel}>
              Party size
            </label>
            <div className="relative">
              <select
                id="res-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={`${controlClass} appearance-none pr-8`}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={String(n)}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
                <option value="10+">10+ guests</option>
              </select>
              <IconChevronDown className="pointer-events-none absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-nav/40" />
            </div>
          </div>

          <div className={fieldShell}>
            <label htmlFor="res-date" className={fieldLabel}>
              Preferred date
            </label>
            <input
              id="res-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`${controlClass} cursor-text [color-scheme:light]`}
            />
          </div>

          <div className={fieldShell}>
            <label htmlFor="res-time" className={fieldLabel}>
              Preferred time
            </label>
            <div className="relative">
              <select
                id="res-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={`${controlClass} appearance-none pr-8`}
              >
                <option value="">Flexible / not sure yet</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="7:00 PM">7:00 PM</option>
                <option value="8:00 PM">8:00 PM</option>
                <option value="9:00 PM">9:00 PM</option>
                <option value="Flexible">Flexible</option>
              </select>
              <IconChevronDown className="pointer-events-none absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-nav/40" />
            </div>
          </div>

          <div className={`${fieldShell} pb-4`}>
            <label htmlFor="res-notes" className={fieldLabel}>
              Special requests
            </label>
            <textarea
              id="res-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Occasion, dietary needs, seating preferences…"
              className={`${controlClass} min-h-[5.5rem] resize-y leading-relaxed`}
            />
          </div>

          {error ? (
            <p
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-800"
              role="alert"
            >
              {error}
            </p>
          ) : null}

          <div className="pt-1">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-6 py-4 font-serif text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition-[transform,opacity,box-shadow] hover:opacity-[0.96] active:scale-[0.99] sm:py-[1.125rem]"
            >
              <IconWhatsAppMark className="h-5 w-5 shrink-0 text-white" />
              Send reservation request
            </button>
            <p className="mt-3 text-center font-sans text-xs text-brand-nav/70">
              Opens WhatsApp in a new tab with your details ready to send.
            </p>
          </div>
        </form>
      </div>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105 md:bottom-8 md:right-8"
        aria-label="Contact us on WhatsApp"
      >
        <svg
          className="h-7 w-7 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
