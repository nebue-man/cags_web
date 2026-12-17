import Link from "next/link";
import type { ReactNode } from "react";
import { QRCodeSVG } from "qrcode.react";
import { GemLogo } from "./gem-logo";
import { LogoutButton } from "./logout-button";
import { NavLink, type NavItem } from "./nav-link";
import { buttonClass } from "./ui";
import { currentStudent, enrolledCourse, unreadNotificationCount } from "@/lib/sample-data/hub";

const nav: NavItem[] = [
  { href: "/hub", label: "Dashboard", prefix: false },
  { href: "/hub/courses", label: "Courses" },
  { href: `/hub/classes/${enrolledCourse.slug}`, label: "My classes" },
  { href: "/hub/attendance", label: "Attendance" },
  { href: "/hub/results", label: "Results & reports" },
  { href: "/hub/payments", label: "Payments" },
  { href: "/hub/notifications", label: "Notifications", badge: String(unreadNotificationCount) },
];

const menuLink = "flex h-[42px] items-center rounded-[10px] px-3 text-sm text-navy no-underline hover:bg-page hover:text-navy";

/** CAGS Hub (student portal) shell: navy header, light sidebar and the student's QR card. */
export function HubShell({ children }: { children: ReactNode }) {
  const s = currentStudent;
  const initials = s.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-page text-navy">
      <header className="bg-navy">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-8">
          <Link href="/hub" className="flex items-center gap-2.5 text-white no-underline hover:text-white">
            <GemLogo />
            <span className="text-lg font-bold tracking-[0.04em]">CAGS</span>
            <span className="text-[13px] text-gold">Hub</span>
          </Link>
          <div className="flex items-center gap-3.5">
            <Link href="/" className="px-1 py-3 text-sm text-mist no-underline hover:text-white">
              Website
            </Link>
            <Link
              href="/hub/notifications"
              aria-label={`Notifications, ${unreadNotificationCount} unread`}
              className="relative flex size-11 items-center justify-center rounded-full border border-navy-line"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
                <path d="M10 20a2 2 0 0 0 4 0" />
              </svg>
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-[5px] text-[11px] font-bold text-navy">
                {unreadNotificationCount}
              </span>
            </Link>
            <details className="relative">
              <summary
                aria-label="Account menu"
                className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full bg-gold font-bold text-navy"
              >
                {initials}
              </summary>
              <div className="absolute top-[54px] right-0 z-20 flex w-[250px] flex-col gap-0.5 rounded-2xl bg-card p-2 text-navy shadow-menu">
                <div className="mb-1 border-b border-line-soft px-3 pt-2.5 pb-3">
                  <div className="font-bold">{s.name}</div>
                  <div className="text-[13px] text-muted">
                    {s.id} · {s.email}
                  </div>
                </div>
                <Link href="/hub/account" className={menuLink}>Edit profile</Link>
                <Link href="/hub/account#password" className={menuLink}>Change password</Link>
                <Link href="/hub/account#alerts" className={menuLink}>Notification settings</Link>
                <LogoutButton
                  to="/login"
                  className={`${menuLink} mt-1 w-full cursor-pointer border-x-0 border-b-0 border-t border-solid border-line-soft bg-transparent text-left text-bad hover:text-bad`}
                />
              </div>
            </details>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-7 px-8 pt-7 pb-16">
        <aside className="flex max-w-[280px] flex-[1_1_240px] flex-col gap-4">
          <nav aria-label="CAGS Hub" className="flex flex-col gap-0.5 rounded-card bg-card p-3.5">
            <div className="mb-2 border-b border-line-soft px-3 pt-2 pb-3.5">
              <div className="font-bold">{s.name}</div>
              <div className="text-[13px] text-muted">
                Student ID <b className="text-primary">{s.id}</b>
              </div>
            </div>
            {nav.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </nav>
          <section aria-label="My attendance QR" className="flex flex-col items-center gap-2.5 rounded-card bg-card p-4 text-center">
            <div className="text-xs font-bold tracking-[0.1em] text-primary">MY ATTENDANCE QR</div>
            <div className="rounded-[14px] border border-line-soft p-2 leading-none">
              {/* Sample token. The real QR holds a signed opaque token, never the Student ID (docs/adr/0003). */}
              <QRCodeSVG value={`cags:qr:sample:${s.id}`} size={132} fgColor="#17193A" aria-label={`Attendance QR code for ${s.id}`} />
            </div>
            <div className="text-xs leading-normal text-muted">Show this at the class gate</div>
            <a href="#" className={buttonClass("primary", "sm", "w-full")}>
              Download QR
            </a>
          </section>
        </aside>
        <main className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">{children}</main>
      </div>
    </div>
  );
}
