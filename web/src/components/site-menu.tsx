"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The public site's menu on phones and tablets (below 1024px), where the
 * header has no room for the full link row. Closes on a link, Escape, or
 * when the window grows to desktop width.
 */
export function SiteMenu({ links }: { links: ReadonlyArray<readonly [href: string, label: string]> }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onWide = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#D3DCE8] bg-white text-site-navy"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <nav
          id="site-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-[#E6EAF0] bg-white shadow-[0_18px_40px_rgba(15,26,43,0.12)]"
        >
          <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-2 sm:px-8">
            {links.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center border-b border-[#E6EAF0] text-[17px] font-medium text-site-navy last:border-b-0 hover:text-site-accent-dark"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
