"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Card, Pill, buttonClass, cx } from "@/components/ui";

type Mark = "present" | "absent" | null;

interface Row {
  id: string;
  name: string;
  checkIn: { label: string; byQr: boolean } | null;
  progress: string;
  done?: boolean;
  mark: Mark;
}

const initial: Row[] = [
  { id: "CAGS-0142", name: "Kavindi Fernando", checkIn: { label: "QR · 9:02 AM", byQr: true }, progress: "8 / 12", mark: "present" },
  { id: "CAGS-0761", name: "Ruwan Jayasinghe", checkIn: { label: "QR · 8:57 AM", byQr: true }, progress: "12 / 12 · done", done: true, mark: "present" },
  { id: "CAGS-1530", name: "Chathura Dissanayake", checkIn: { label: "Marked by hand", byQr: false }, progress: "5 / 12", mark: "absent" },
  { id: "CAGS-1877", name: "Hiruni Gunasekara", checkIn: null, progress: "3 / 12", mark: null },
  { id: "CAGS-2205", name: "Malith Senanayake", checkIn: null, progress: "4 / 12", mark: null },
];

const toggle = "h-9 cursor-pointer rounded-full px-3.5 text-[13px]";

export function MarkAttendance() {
  const [rows, setRows] = useState(initial);
  const setMark = (id: string, mark: Mark) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, mark } : r)));
  const markRestAbsent = () => setRows((rs) => rs.map((r) => (r.mark ? r : { ...r, mark: "absent" })));

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        <Tile label="Booked" value="70" />
        <Tile label="Present" value="53" className="text-ok" note="51 by QR · 2 by hand" />
        <Tile label="Absent" value="3" className="text-bad" />
        <Tile label="Not checked in yet" value="14" className="text-warn-strong" />
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Link href="/gate" className={buttonClass("dark", "lg", "px-5 text-sm")}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EED28D" strokeWidth="2" aria-hidden="true">
            <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 12h10" />
          </svg>
          Open QR gate scanner
        </Link>
        <label className="flex flex-[1_1_260px]">
          <span className="sr-only">Find student</span>
          <input
            type="search"
            placeholder="Find by student ID, NIC or name"
            className="h-12 w-full rounded-full border border-line bg-card px-[18px] text-sm"
          />
        </label>
        <Button variant="secondary" size="lg" className="text-sm font-semibold" onClick={markRestAbsent}>
          Mark the rest absent
        </Button>
      </div>

      <Card className="overflow-x-auto">
        <table className="data-table min-w-[720px]">
          <thead>
            <tr>
              <th scope="col" className="w-[14%]">Student ID</th>
              <th scope="col" className="w-[24%]">Name</th>
              <th scope="col" className="w-[22%]">Check-in</th>
              <th scope="col" className="w-[14%]">Progress</th>
              <th scope="col" className="w-[26%] text-right!">Attendance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <th scope="row" className="font-bold">{r.id}</th>
                <td>{r.name}</td>
                <td className={r.checkIn ? "" : "text-muted"}>
                  {r.checkIn ? <Pill tone={r.checkIn.byQr ? "info" : "neutral"}>{r.checkIn.label}</Pill> : "Not checked in"}
                </td>
                <td>{r.done ? <Pill tone="ok">{r.progress}</Pill> : r.progress}</td>
                <td className="text-right">
                  <span className="inline-flex gap-1.5">
                    <button
                      type="button"
                      aria-pressed={r.mark === "present"}
                      onClick={() => setMark(r.id, "present")}
                      className={cx(
                        toggle,
                        r.mark === "present" ? "border-none bg-[#1F7A4D] font-bold text-white" : "border border-line bg-card font-semibold text-ink-2",
                      )}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      aria-pressed={r.mark === "absent"}
                      onClick={() => setMark(r.id, "absent")}
                      className={cx(
                        toggle,
                        r.mark === "absent" ? "border-none bg-bad font-bold text-white" : "border border-line bg-card font-semibold text-ink-2",
                      )}
                    >
                      Absent
                    </button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

function Tile({ label, value, className = "", note }: { label: string; value: string; className?: string; note?: string }) {
  return (
    <div className="rounded-panel bg-card px-[18px] py-4">
      <div className="text-[13px] text-muted">{label}</div>
      <div className={`text-[26px] font-bold ${className}`}>{value}</div>
      {note && <div className="text-xs text-muted">{note}</div>}
    </div>
  );
}
