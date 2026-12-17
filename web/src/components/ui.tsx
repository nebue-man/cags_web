import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Join class names, skipping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------- Status pills ---------- */

export type Tone = "ok" | "bad" | "info" | "warn" | "neutral";

const toneClass: Record<Tone, string> = {
  ok: "bg-ok-bg text-ok",
  bad: "bg-bad-bg text-bad",
  info: "bg-info-bg text-info",
  warn: "bg-warn-bg text-warn",
  neutral: "bg-page text-ink-2",
};

export function Pill({
  tone,
  children,
  size = "md",
  className,
}: {
  tone: Tone;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "px-2 py-[3px] text-[11px]",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-xs",
  };
  return (
    <span
      className={cx(
        "inline-block whitespace-nowrap rounded-full font-bold",
        sizes[size],
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Surfaces ---------- */

export function Card({
  children,
  className,
  as: Tag = "section",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article" | "aside";
} & Omit<ComponentProps<"section">, "ref">) {
  return (
    <Tag className={cx("rounded-card bg-card", className)} {...rest}>
      {children}
    </Tag>
  );
}

export function CardHeader({ title, aside }: { title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-[22px] py-[18px]">
      <h2 className="m-0 text-[17px] font-bold">{title}</h2>
      {aside}
    </div>
  );
}

export function PageTitle({
  title,
  intro,
  eyebrow,
  actions,
}: {
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        {eyebrow && <div className="text-sm text-muted">{eyebrow}</div>}
        <h1 className="m-0 font-serif text-[44px] font-normal leading-none">{title}</h1>
        {intro && <p className="m-0 max-w-[640px] text-[15px] leading-normal text-muted">{intro}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}

export function StatTile({
  label,
  value,
  note,
  tone,
}: {
  label: ReactNode;
  value: ReactNode;
  note?: ReactNode;
  tone?: "bad" | "warn" | "ok";
}) {
  const valueTone = tone === "bad" ? "text-bad" : tone === "warn" ? "text-warn-strong" : tone === "ok" ? "text-ok" : "";
  return (
    <div className="flex flex-col gap-1.5 rounded-panel bg-card p-[18px]">
      <div className="text-[13px] font-semibold text-muted">{label}</div>
      <div className={cx("text-[30px] font-bold leading-none", valueTone)}>{value}</div>
      {note && <div className="text-xs text-muted">{note}</div>}
    </div>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">{children}</div>;
}

/* ---------- Buttons and links ---------- */

type Variant = "primary" | "secondary" | "dark" | "gold" | "danger" | "ghost" | "disabled";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark hover:text-white",
  secondary: "border border-line bg-card text-navy hover:text-navy",
  dark: "bg-navy text-white hover:text-white",
  gold: "bg-gold text-navy hover:text-navy",
  danger: "border border-line bg-card text-bad hover:text-bad",
  ghost: "bg-transparent text-primary",
  disabled: "cursor-not-allowed bg-line text-muted hover:text-muted",
};
const sizeClass: Record<Size, string> = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-11 px-[18px] text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cx(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-bold no-underline whitespace-nowrap",
    variantClass[variant],
    sizeClass[size],
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...rest
}: { variant?: Variant; size?: Size } & ComponentProps<"button">) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: { variant?: Variant; size?: Size } & ComponentProps<typeof Link>) {
  return <Link className={buttonClass(variant, size, className)} {...rest} />;
}

/* ---------- Filter chips ---------- */

export function Chip({
  on,
  children,
  onClick,
  size = "sm",
}: {
  on: boolean;
  children: ReactNode;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}) {
  const h = size === "sm" ? "h-9 px-3.5 text-[13px]" : size === "md" ? "h-10 px-4 text-sm" : "h-11 px-[18px] text-sm";
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx(
        "cursor-pointer rounded-full font-semibold",
        h,
        on ? "border-none bg-navy text-white" : "border border-line bg-card text-navy",
      )}
    >
      {children}
    </button>
  );
}

/* ---------- Form fields ---------- */

const fieldBase =
  "h-11 w-full rounded-[10px] border border-line bg-card px-3 text-sm font-normal text-navy disabled:border-line-soft disabled:bg-subtle disabled:text-muted";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cx("flex flex-col gap-1.5 text-[13px] font-semibold", className)}>
      {label}
      {children}
      {hint && <span className="text-xs font-medium text-muted">{hint}</span>}
    </label>
  );
}

export function TextInput({ className, ...rest }: ComponentProps<"input">) {
  return <input className={cx(fieldBase, className)} {...rest} />;
}

export function TextArea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={cx(fieldBase, "h-auto min-h-24 py-2.5", className)} {...rest} />;
}

export function Select({
  options,
  className,
  ...rest
}: { options: readonly string[] } & ComponentProps<"select">) {
  return (
    <select className={cx(fieldBase, "px-2.5", className)} {...rest}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

export function ReadOnlyValue({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-11 items-center rounded-[10px] border border-line-soft bg-subtle px-3 text-sm font-medium text-muted">
      {children}
    </div>
  );
}

/** A dashed drop zone used for file uploads in the prototype. */
export function DropZone({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-panel border-2 border-dashed border-line bg-subtle px-5 py-6 text-center text-sm text-muted">
      {children}
    </div>
  );
}

/** A progress bar. */
export function Bar({ pct, tone = "primary" }: { pct: number; tone?: "primary" | "bad" }) {
  return (
    <span className="block h-2 w-full overflow-hidden rounded-full bg-line-soft">
      <span
        className={cx("block h-full", tone === "bad" ? "bg-bad-bar" : "bg-primary")}
        style={{ width: `${pct}%` }}
      />
    </span>
  );
}
