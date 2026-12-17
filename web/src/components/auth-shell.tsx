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
    <div className="flex min-h-dvh flex-wrap bg-page text-navy">
      <aside className="flex flex-[1_1_420px] flex-col gap-6 bg-navy p-10 text-white">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline hover:text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EED28D" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M2 9h20M12 21L8 9l4-6 4 6z" />
          </svg>
          <span className="text-lg font-bold tracking-[0.04em]">CAGS</span>
          <span className="ml-1 text-[13px] text-gold">{badge}</span>
        </Link>
        <div className="mt-auto flex flex-col gap-4">
          <h1 className="m-0 font-serif text-[60px] font-normal leading-none">
            {headline}
            <br />
            <em className="text-gold">{accent}</em>
          </h1>
          <p className="m-0 max-w-[420px] text-base leading-relaxed text-mist">{blurb}</p>
        </div>
        <div className="flex aspect-video w-full items-center justify-center rounded-card bg-navy-2 text-sm text-[#9A9CC4]">
          Lab or gemstone photo
        </div>
      </aside>
      <main className="flex flex-[1_1_480px] items-center justify-center px-12 py-14">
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
