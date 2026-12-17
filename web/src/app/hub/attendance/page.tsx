import type { Metadata } from "next";
import { AttendanceHistory } from "./attendance-history";

export const metadata: Metadata = { title: "Attendance" };

export default function AttendancePage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[44px] font-normal leading-none">Attendance</h1>
        <p className="mt-1.5 mb-0 text-[15px] text-muted">Updated automatically each time your QR is scanned at the gate.</p>
      </div>
      <AttendanceHistory />
    </>
  );
}
