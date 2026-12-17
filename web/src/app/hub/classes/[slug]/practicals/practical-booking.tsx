"use client";

import { useState } from "react";
import { Button, Pill, cx } from "@/components/ui";
import { practicalsPerDay, slotView } from "@/lib/domain/practicals";
import type { PracticalTopicSlots } from "@/lib/domain/types";

const ATTENDED = 7;
const ALREADY_BOOKED = 1; // Topic 8

export function PracticalBooking({
  topics,
  alreadyBookedPerDay,
  batchEndDate,
}: {
  topics: PracticalTopicSlots[];
  alreadyBookedPerDay: Record<string, number>;
  batchEndDate: string;
}) {
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [saved, setSaved] = useState(false);

  const perDay = practicalsPerDay(topics, picks, alreadyBookedPerDay);
  const count = Object.keys(picks).length;
  const booked = ALREADY_BOOKED + (saved ? count : 0);
  const left = topics.length - (saved ? count : 0);

  function toggle(topic: number, slotId: string) {
    setPicks((prev) => {
      const next = { ...prev };
      if (next[topic] === slotId) delete next[topic];
      else next[topic] = slotId;
      return next;
    });
    setSaved(false);
  }

  const summary = saved
    ? `${count} booked · SMS confirmation sent · your timeline is updated`
    : count
      ? `${count} slot${count > 1 ? "s" : ""} selected`
      : "Pick a slot for each remaining topic.";

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3.5">
        <Stat label="Practicals attended">
          <span className="text-primary">
            {ATTENDED} <span className="text-[15px] font-medium text-muted">/ 12</span>
          </span>
        </Stat>
        <Stat label="Booked">{booked}</Stat>
        <Stat label="Still to book">
          <span className="text-warn-strong">{left}</span>
        </Stat>
        <div className="rounded-panel bg-card px-[18px] py-4">
          <div className="text-[13px] text-muted">Finish before</div>
          <div className="mt-1 text-xl font-bold">{batchEndDate}</div>
          <div className="text-xs text-muted">49 days left</div>
        </div>
      </div>

      <div className="rounded-2xl bg-warn-bg px-[18px] py-3.5 text-sm leading-relaxed text-[#5A4511]">
        Book <b>one slot per topic</b>, up to <b>3 sessions a day</b>. Each session is 2 hours. Finish all 12 before the
        course ends — sessions after the end date, and repeats of a topic you&apos;ve attended, are paid.
      </div>

      <section className="flex flex-col gap-1 rounded-card bg-card p-[22px]">
        <h2 className="mt-0 mb-2.5 text-lg font-bold">Practical timeline</h2>

        <TimelineRow
          marker={
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          }
          title="Topics 1 – 7"
          meta="Attended between 2 and 11 Dec"
          badge={<Pill tone="ok" className="py-[5px]">Attended</Pill>}
        />
        <TimelineRow
          marker={<TopicDot n={8} chosen />}
          title="Topic 8"
          meta="Mon 14 Dec · 9:00 – 11:00 AM · Lab 1 · show your QR at the lab"
          badge={<Pill tone="info" className="py-[5px]">Booked</Pill>}
        />

        {topics.map((t) => {
          const chosen = picks[t.topic];
          return (
            <div key={t.topic} className="flex items-start gap-3.5 border-b border-line-soft py-3.5">
              <TopicDot n={t.topic} chosen={!!chosen} />
              <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                <div className="flex flex-wrap justify-between gap-2.5">
                  <div className="text-[15px] font-bold">Topic {t.topic}</div>
                  <Pill tone={chosen ? "info" : "warn"} className="py-[5px]">
                    {chosen ? (saved ? "Booked" : "Selected") : "Pick a slot"}
                  </Pill>
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.slots.map((s) => {
                    const v = slotView(s, chosen === s.id, perDay);
                    const off = v.state === "full" || v.state === "day-limit";
                    return (
                      <button
                        key={s.id}
                        type="button"
                        disabled={off}
                        aria-pressed={v.state === "selected"}
                        onClick={() => toggle(t.topic, s.id)}
                        className={cx(
                          "flex min-w-[150px] flex-col items-start gap-0.5 rounded-xl px-3.5 py-2.5 text-left",
                          v.state === "selected" && "cursor-pointer border-2 border-primary bg-info-bg text-navy",
                          v.state === "open" && "cursor-pointer border border-line bg-card text-navy",
                          off && "cursor-not-allowed border border-line-soft bg-off text-off-ink",
                        )}
                      >
                        <span className="text-sm font-bold">{v.day}</span>
                        <span className="text-xs">{v.note}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card px-5 py-4">
        <span className="text-sm">{summary}</span>
        <Button
          size="lg"
          variant={count && !saved ? "primary" : "disabled"}
          disabled={!count || saved}
          onClick={() => setSaved(true)}
        >
          {saved ? "Booked" : "Confirm booking"}
        </Button>
      </div>
    </>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-panel bg-card px-[18px] py-4">
      <div className="text-[13px] text-muted">{label}</div>
      <div className="text-[26px] font-bold">{children}</div>
    </div>
  );
}

function TopicDot({ n, chosen }: { n: number; chosen: boolean }) {
  return (
    <span
      className={cx(
        "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold",
        chosen ? "border-2 border-dashed border-primary text-primary" : "border-[1.5px] border-line text-muted",
      )}
    >
      {n}
    </span>
  );
}

function TimelineRow({
  marker,
  title,
  meta,
  badge,
}: {
  marker: React.ReactNode;
  title: string;
  meta: string;
  badge: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3.5 border-b border-line-soft py-3.5">
      {marker}
      <div className="flex-1">
        <div className="text-[15px] font-bold">{title}</div>
        <div className="text-[13px] text-muted">{meta}</div>
      </div>
      {badge}
    </div>
  );
}
