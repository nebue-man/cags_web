"use client";

import { useState } from "react";
import { Bar, Chip, Pill, cx, type Tone } from "@/components/ui";
import type { SessionType } from "@/lib/domain/types";
import { attendanceCourses, checkIns, type AttendanceCourseId } from "@/lib/sample-data/hub";

type Filter = "all" | SessionType;
type Sort = "new" | "old" | "cls";

const filters: Array<[Filter, string]> = [
  ["all", "All classes"],
  ["Theory", "Theory"],
  ["Practical", "Practicals"],
  ["Online", "Online"],
];
const sorts: Array<[Sort, string]> = [
  ["new", "Newest"],
  ["old", "Oldest"],
  ["cls", "By class"],
];
const typeRank: Record<SessionType, number> = { Theory: 0, Online: 1, Practical: 2 };
const typeTone: Record<SessionType, Tone> = { Practical: "info", Online: "warn", Theory: "neutral" };

const grid = "grid grid-cols-[1.1fr_0.8fr_1.8fr_1.2fr_0.9fr] items-center gap-3 border-b border-line-soft px-5 py-3";

export function AttendanceHistory() {
  const [course, setCourse] = useState<AttendanceCourseId>("tg");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("new");

  const rows = checkIns
    .filter((r) => r.course === course && (filter === "all" || r.type === filter))
    .sort((a, b) => {
      if (sort === "new") return b.sortKey - a.sortKey;
      if (sort === "old") return a.sortKey - b.sortKey;
      return a.type === b.type ? a.order - b.order : typeRank[a.type] - typeRank[b.type];
    });

  const current = attendanceCourses.find((c) => c.id === course)!;
  const emptyText =
    course === "cad"
      ? "No classes yet — attendance will appear here once the course starts."
      : "No sessions match this filter.";

  return (
    <>
      <div role="group" aria-label="Choose a course" className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
        {attendanceCourses.map((c) => {
          const on = c.id === course;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setCourse(c.id)}
              className={cx(
                "flex cursor-pointer flex-col gap-2 rounded-panel border-2 bg-card p-[18px] text-left text-navy",
                on ? "border-primary shadow-pick" : "border-transparent",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold">{c.name}</span>
                <Pill tone={c.pct === 100 ? "ok" : c.pct ? "info" : "neutral"} size="sm">
                  {c.tag}
                </Pill>
              </span>
              <span className="text-[13px] text-muted">{c.meta}</span>
              <Bar pct={c.pct} />
            </button>
          );
        })}
      </div>

      <section className="overflow-x-auto rounded-card bg-card">
        <div className="flex flex-col gap-3.5 px-5 pt-5 pb-2.5">
          <h2 className="m-0 text-[17px] font-bold">Check-in history</h2>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Show class type" className="flex flex-wrap gap-2">
              {filters.map(([id, label]) => (
                <Chip key={id} on={filter === id} onClick={() => setFilter(id)}>
                  {label}
                </Chip>
              ))}
            </div>
            <div role="group" aria-label="Sort" className="flex items-center gap-1.5 text-[13px] text-muted">
              Sort:
              {sorts.map(([id, label]) => (
                <Chip key={id} on={sort === id} onClick={() => setSort(id)}>
                  {label}
                </Chip>
              ))}
            </div>
          </div>
          <div className="text-[13px] text-muted">
            Course: <b className="text-navy">{current.name}</b> · showing {rows.length} sessions · tap a course card above to
            switch
          </div>
        </div>

        <div role="table" aria-label="Check-in history" className="min-w-[600px]">
          <div role="row" className={cx(grid, "text-xs font-semibold text-muted")}>
            {["Date", "Type", "Class", "Check-in", "Status"].map((h) => (
              <span key={h} role="columnheader">
                {h}
              </span>
            ))}
          </div>
          {rows.map((r) => (
            <div key={`${r.date}-${r.session}`} role="row" className={cx(grid, "text-sm")}>
              <span role="cell">{r.date}</span>
              <span role="cell">
                <Pill tone={typeTone[r.type]}>{r.type}</Pill>
              </span>
              <span role="cell" className="font-semibold">
                {r.session}
              </span>
              <span role="cell">{r.how}</span>
              <span role="cell">
                <Pill tone={r.present ? "ok" : "bad"}>{r.present ? "Present" : "Absent"}</Pill>
              </span>
            </div>
          ))}
        </div>
        {rows.length === 0 && <div className="px-5 py-7 text-center text-sm text-muted">{emptyText}</div>}
      </section>
    </>
  );
}
