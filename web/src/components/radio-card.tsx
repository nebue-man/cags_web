import { cx } from "./ui";

/** A large radio-style option used for payment plans and methods. */
export function RadioCard({
  label,
  note,
  selected,
  onSelect,
}: {
  label: string;
  note: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cx(
        "flex w-full cursor-pointer items-center gap-3 rounded-xl bg-card px-3.5 py-3 text-left text-navy",
        selected ? "border-2 border-primary" : "border border-line",
      )}
    >
      <span
        className={cx(
          "size-[18px] shrink-0 rounded-full",
          selected ? "border-[6px] border-primary" : "border-[1.5px] border-radio",
        )}
      />
      <span className="flex flex-col">
        <span className="text-sm font-semibold">{label}</span>
        <span className="text-xs text-muted">{note}</span>
      </span>
    </button>
  );
}
