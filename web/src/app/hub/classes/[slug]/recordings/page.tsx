import type { Metadata } from "next";
import { Pill, type Tone } from "@/components/ui";

export const metadata: Metadata = { title: "Recordings" };

const recordings: Array<{ title: string; length: string; availability: string; tone: Tone }> = [
  { title: "Online class — 10 Dec · [Lesson title]", length: "1 h 52 min", availability: "Available until 20 Dec · 7 days left", tone: "warn" },
  { title: "Online class — 8 Dec · [Lesson title]", length: "2 h 04 min", availability: "Removed tomorrow", tone: "bad" },
  { title: "Practical demo — loupe technique", length: "24 min", availability: "Available until course ends · 31 Jan", tone: "info" },
];

/** Recordings are streamed only and never downloadable (docs/adr/0002). */
export default function RecordingsPage() {
  return (
    <>
      <div className="rounded-2xl bg-warn-bg px-[18px] py-3.5 text-sm text-[#5A4511]">
        Recordings are available for a limited time set by the office, then removed automatically.
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[18px]">
        {recordings.map((r) => (
          <article key={r.title} className="flex flex-col overflow-hidden rounded-card bg-card">
            <div className="flex aspect-video items-center justify-center bg-navy">
              <button
                type="button"
                aria-label={`Play ${r.title}`}
                className="flex size-16 cursor-pointer items-center justify-center rounded-full border-none bg-gold"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" fill="#17193A" />
                </svg>
              </button>
            </div>
            <div className="flex flex-col gap-1.5 p-[18px]">
              <h2 className="m-0 text-base font-bold">{r.title}</h2>
              <div className="text-[13px] text-muted">{r.length}</div>
              <Pill tone={r.tone} className="self-start py-[5px]">
                {r.availability}
              </Pill>
            </div>
          </article>
        ))}
      </div>
      <div className="text-[13px] text-muted">
        Recordings are for your own study — downloading and sharing are disabled.
      </div>
    </>
  );
}
