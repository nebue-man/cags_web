import type { Metadata } from "next";
import { AttendanceViews } from "./attendance-views";
import { MarkAttendance } from "./mark-attendance";

export const metadata: Metadata = { title: "Attendance" };

export default function AdminAttendancePage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Attendance</h1>
          <div className="mt-1 text-sm text-muted">Check-ins from the QR gate appear here live. Mark anyone else by hand.</div>
        </div>
        <label className="flex">
          <span className="sr-only">Session</span>
          <select className="h-11 min-w-[340px] rounded-xl border border-line bg-card px-3 text-sm">
            <option>Mon 14 Dec · Trading Gemmology · Practical Topic 8 · 9:00 – 11:00 · Lab 1</option>
            <option>Mon 14 Dec · CAD Jewellery · Class 3 · 9:00 – 4:00</option>
          </select>
        </label>
      </div>
      <AttendanceViews />
      <MarkAttendance />
      <div className="text-[13px] text-muted">
        Every change updates the student&apos;s profile straight away. When a student reaches 12 / 12, they and the office get
        a completion message.
      </div>
    </>
  );
}
