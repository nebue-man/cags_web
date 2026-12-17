import type { ComponentProps } from "react";
import { cx } from "./ui";

/** Pill-shaped search box and select used in admin list toolbars. Labels are visually hidden. */
export function ToolbarSearch({ label, className, ...rest }: { label: string } & ComponentProps<"input">) {
  return (
    <label className={cx("flex flex-[1_1_280px]", className)}>
      <span className="sr-only">{label}</span>
      <input
        type="search"
        className="h-[46px] w-full rounded-full border border-line bg-card px-[18px] text-sm"
        {...rest}
      />
    </label>
  );
}

export function ToolbarSelect({ label, options }: { label: string; options: readonly string[] }) {
  return (
    <label className="flex">
      <span className="sr-only">{label}</span>
      <select className="h-[46px] rounded-full border border-line bg-card px-3.5 text-sm">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
