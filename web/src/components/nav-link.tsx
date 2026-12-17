"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "./ui";

export interface NavItem {
  href: string;
  label: string;
  badge?: string;
  /** Match child routes too (e.g. /hub/courses/...). Defaults to true except for root dashboards. */
  prefix?: boolean;
}

/** One sidebar link. `dark` is the navy admin/staff sidebar; light is the Hub sidebar. */
export function NavLink({ item, dark = false }: { item: NavItem; dark?: boolean }) {
  const pathname = usePathname();
  const prefix = item.prefix ?? true;
  const on = pathname === item.href || (prefix && pathname.startsWith(item.href + "/"));

  const tone = dark
    ? on
      ? "bg-gold font-bold text-navy hover:text-navy"
      : "font-medium text-mist hover:text-white"
    : on
      ? "bg-info-bg font-bold text-primary"
      : "font-medium text-ink-2 hover:text-navy";

  const badgeTone = dark && on ? "bg-navy text-gold" : "bg-gold text-navy";

  return (
    <Link
      href={item.href}
      aria-current={on ? "page" : undefined}
      className={cx("flex h-11 items-center gap-2 rounded-xl px-3.5 text-sm no-underline", tone)}
    >
      {item.label}
      {item.badge && (
        <span className={cx("ml-auto rounded-full px-2 py-0.5 text-xs font-bold", badgeTone)}>{item.badge}</span>
      )}
    </Link>
  );
}
