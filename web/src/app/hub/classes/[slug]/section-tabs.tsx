"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/components/ui";

const sections = [
  ["", "Classes & materials"],
  ["/practicals", "Practical sessions"],
  ["/assignments", "Assignments"],
  ["/recordings", "Recordings"],
] as const;

export function CourseSectionTabs({ base }: { base: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Course sections" className="flex flex-wrap gap-2">
      {sections.map(([suffix, label]) => {
        const href = base + suffix;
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
