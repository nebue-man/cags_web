"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/components/ui";

const views = [
  ["/admin/attendance", "Mark attendance"],
  ["/admin/attendance/report", "Attendance report"],
] as const;

export function AttendanceViews() {
  const pathname = usePathname();
  return (
    <nav aria-label="Attendance views" className="flex flex-wrap gap-2">
      {views.map(([href, label]) => {
        const on = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? "page" : undefined}
            className={cx(
              "flex h-11 items-center rounded-full px-[18px] text-sm font-semibold no-underline",
              on ? "bg-navy text-white hover:text-white" : "border border-line bg-card text-navy hover:text-navy",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
