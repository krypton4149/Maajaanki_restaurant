"use client";

import { useState } from "react";

const TABS = [
  { id: "all", label: "All moments" },
  { id: "dishes", label: "Signature dishes" },
  { id: "spaces", label: "The spaces" },
  { id: "kitchen", label: "The kitchen" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function GalleryPageTabs() {
  const [active, setActive] = useState<TabId>("all");

  return (
    <nav aria-label="Gallery categories" className="w-full">
      <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:gap-x-10 md:gap-x-14 lg:gap-x-20">
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <li key={tab.id}>
              <button
                type="button"
                onClick={() => setActive(tab.id)}
                className={[
                  "border-b-2 px-2 pb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors md:text-[11px]",
                  isActive
                    ? "border-menu-copper text-menu-copper"
                    : "border-transparent text-brand-nav/85 hover:text-brand-dark",
                ].join(" ")}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
      <div
        className="mt-4 w-full border-b border-black/[0.07]"
        aria-hidden
      />
    </nav>
  );
}
