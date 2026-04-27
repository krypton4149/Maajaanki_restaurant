"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/heritage", label: "Heritage" },
  { href: "/the-thali", label: "The Thali" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

function IconMenu() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-brand-bg pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6 md:gap-6 md:px-10 md:py-5">
        <Link
          href="/"
          className="shrink-0 font-serif text-xl font-bold tracking-tight text-brand-dark sm:text-2xl md:text-[1.65rem]"
        >
          Maa Jaanki
        </Link>

        <nav
          className="hidden items-center gap-8 font-serif text-[0.95rem] font-normal md:flex"
          aria-label="Main"
        >
          {nav.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={
                  active
                    ? "border-b border-brand-copper pb-0.5 text-brand-copper"
                    : "text-brand-nav transition-colors hover:text-brand-copper"
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/reservations"
            className="hidden rounded-sm bg-brand-dark px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-bg transition-opacity hover:opacity-90 md:inline-block"
          >
            Reservations
          </Link>
          <Link
            href="/reservations"
            className="inline-flex rounded-sm border border-brand-dark bg-brand-dark px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-bg transition-opacity hover:opacity-90 md:hidden"
          >
            Reserve
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md border border-black/10 text-brand-dark transition-colors hover:bg-black/[0.04] md:hidden"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label="Open menu"
          >
            <IconMenu />
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[100] md:hidden"
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(20rem,88vw)] max-w-full flex-col border-l border-black/10 bg-brand-bg shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
              <span className="font-serif text-lg font-semibold text-brand-dark">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-md border border-black/10 text-brand-dark hover:bg-black/[0.04]"
                aria-label="Close menu"
              >
                <IconClose />
              </button>
            </div>
            <nav
              className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain p-4"
              aria-label="Main mobile"
            >
              {nav.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={
                      active
                        ? "rounded-lg bg-black/[0.06] px-4 py-3.5 font-serif text-base text-brand-copper"
                        : "rounded-lg px-4 py-3.5 font-serif text-base text-brand-dark transition-colors hover:bg-black/[0.04]"
                    }
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-black/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/reservations"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-sm bg-brand-dark py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-bg transition-opacity hover:opacity-90"
              >
                Reservations
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
