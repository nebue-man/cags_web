"use client";

import { useState } from "react";
import { Bar, Chip, Pill, cx, type Tone } from "@/components/ui";
import { AT_RISK_BELOW_PCT, attendancePct, reportStatus, type ReportStatus } from "@/lib/domain/attendance";
import type { AttendanceReportRow } from "@/lib/domain/types";

type Sort = "course" | "batch" | "low" | "id";

const sorts: Array<[Sort, string]> = [
  ["course", "Course"],
  ["batch", "Batch"],
  ["low", "Lowest attendance"],
  ["id", "Student ID"],
];

const statusTone: Record<ReportStatus, Tone> = { Completed: "ok", "At risk": "bad", "On track": "info" };

const compare: Record<Sort, (a: AttendanceReportRow, b: AttendanceReportRow) => number> = {
  course: (a, b) => a.course.localeCompare(b.course) || a.batch.localeCompare(b.batch) || a.studentId.localeCompare(b.studentId),
  batch: (a, b) => a.batch.localeCompare(b.batch) || a.course.localeCompare(b.course) || a.studentId.localeCompare(b.studentId),
  low: (a, b) => attendancePct(a) - attendancePct(b),
  id: (a, b) => a.studentId.localeCompare(b.studentId) || a.course.localeCompare(b.course),
};

const grid = "grid grid-cols-[0.9fr_1.4fr_1.3fr_0.7fr_0.9fr_1.3fr_0.7fr_1fr] items-center gap-2.5 border-b border-line-soft px-5 py-3";

export function AttendanceReport({ rows }: { rows: AttendanceReportRow[] }) {
  const [course, setCourse] = useState("all");
  const [batch, setBatch] = useState("all");
  const [sort, setSort] = useState<Sort>("course");

  const courses = ["all", ...new Set(rows.map((r) => r.course))];
  const batches = ["all", ...new Set(rows.filter((r) => course === "all" || r.course === course).map((r) => r.batch))];

  const shown = rows
    .filter((r) => (course === "all" || r.course === course) && (batch === "all" || r.batch === batch))
    .sort(compare[sort])
    .map((r) => ({ ...r, pct: attendancePct(r), status: reportStatus(r) }));

  const avg = shown.length ? Math.round(shown.reduce((s, r) => s + r.pct, 0) / shown.length) : 0;

  return (
    <>
      <section className="flex flex-col gap-3.5 rounded-card bg-card px-5 py-[18px]">
        <ChipRow label="Course">
          {courses.map((c) => (
            <Chip
              key={c}
              on={course === c}
              onClick={() => {
                setCourse(c);
                setBatch("all");
              }}
            >
              {c === "all" ? "All courses" : c}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Batch">
          {batches.map((b) => (
            <Chip key={b} on={batch === b} onClick={() => setBatch(b)}>
              {b === "all" ? "All batches" : `Batch ${b}`}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Sort by">
          {sorts.map(([id, label]) => (
            <Chip key={id} on={sort === id} onClick={() => setSort(id)}>
              {label}
            </Chip>
          ))}
          <label className="ml-auto flex items-center gap-2 text-[13px] text-muted">
            Period
            <select className="h-[38px] rounded-full border border-line bg-card px-3 text-[13px] text-navy">
              <option>Whole course</option>
              <option>This month</option>
              <option>Last 30 days</option>
              <option>Custom dates</option>
            </select>
          </label>
        </ChipRow>
      </section>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        <Tile label="Students in report" value={shown.length} />
        <Tile label="Average attendance" value={`${avg}%`} className="text-primary" />
        <Tile label={`At risk (under ${AT_RISK_BELOW_PCT}%)`} value={shown.filter((r) => r.status === "At risk").length} className="text-bad" />
        <Tile label="Completed" value={shown.filter((r) => r.status === "Completed").length} className="text-ok" />
      </div>

      <section className="overflow-x-auto rounded-card bg-card">
        <div role="table" aria-label="Attendance report" className="min-w-[900px]">
          <div role="row" className={cx(grid, "text-xs font-semibold text-muted")}>
            {["Student ID", "Name", "Course", "Batch", "Attended", "Attendance", "Absent", "Status"].map((h) => (
              <span key={h} role="columnheader">
                {h}
              </span>
            ))}
          </div>
          {shown.map((r) => (
            <div key={`${r.studentId}-${r.course}`} role="row" className={cx(grid, "text-sm")}>
              <span role="cell" className="font-bold">{r.studentId}</span>
              <span role="cell">{r.name}</span>
              <span role="cell">{r.course}</span>
              <span role="cell">{r.batch}</span>
              <span role="cell">
                {r.attended} / {r.total}
              </span>
              <span role="cell" className="flex items-center gap-2">
                <span className="flex-1">
                  <Bar pct={r.pct} tone={r.status === "At risk" ? "bad" : "primary"} />
                </span>
                <b className="min-w-9 text-[13px]">{r.pct}%</b>
              </span>
              <span role="cell">{r.total - r.attended}</span>
              <span role="cell">
                <Pill tone={statusTone[r.status]}>{r.status}</Pill>
              </span>
            </div>
          ))}
        </div>
        {shown.length === 0 && <div className="p-7 text-center text-sm text-muted">No students match these filters.</div>}
      </section>
    </>
  );
}

function ChipRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="w-16 text-[13px] font-semibold text-muted">{label}</span>
      {children}
    </div>
  );
}

function Tile({ label, value, className = "" }: { label: string; value: number | string; className?: string }) {
  return (
    <div className="rounded-panel bg-card px-[18px] py-4">
      <div className="text-[13px] text-muted">{label}</div>
      <div className={`text-[26px] font-bold ${className}`}>{value}</div>
    </div>
  );
}
