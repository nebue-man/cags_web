import Link from "next/link";
import type { ReactNode } from "react";

/** Split-screen layout for the Hub and staff log-in pages. */
export function AuthShell({
  badge,
  headline,
  accent,
  blurb,
  children,
}: {
  badge: string;
  headline: string;
  accent: string;
  blurb: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-navy md:flex-row">
      <aside className="flex flex-col gap-4 bg-navy px-6 py-6 text-white md:w-[46%] md:gap-6 md:p-8 lg:w-[44%] lg:p-10">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline hover:text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EED28D" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M2 9h20M12 21L8 9l4-6 4 6z" />
          </svg>
          <span className="text-lg font-bold tracking-[0.04em]">CAGS</span>
          <span className="ml-1 text-[13px] text-gold">{badge}</span>
        </Link>
        <div className="flex flex-col gap-3 md:mt-auto md:gap-4">
          <h1 className="m-0 font-serif text-[38px] font-normal leading-none md:text-[42px] lg:text-[60px]">
            {headline}
            <br />
            <em className="text-gold">{accent}</em>
          </h1>
          <p className="m-0 hidden max-w-[420px] text-base leading-relaxed text-mist sm:block">{blurb}</p>
        </div>
        <div className="hidden aspect-video w-full items-center justify-center rounded-card bg-navy-2 text-sm text-[#9A9CC4] md:flex">
          Lab or gemstone photo
        </div>
      </aside>
      <main className="flex flex-1 justify-center px-6 py-8 md:items-center md:px-8 md:py-14 lg:px-12">
        <div className="flex w-full max-w-[420px] flex-col gap-[22px]">
          <Link href="/" className="text-sm text-muted no-underline">
            ← Back to website
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}

export const authInput =
  "h-[52px] w-full rounded-xl border border-line bg-card px-3.5 text-[15px] font-normal text-navy";
export const authLabel = "flex flex-col gap-1.5 text-sm font-semibold";
