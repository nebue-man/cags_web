import type { Metadata } from "next";
import { Button } from "@/components/ui";
import { attendanceReport } from "@/lib/sample-data/admin";
import { AttendanceViews } from "../attendance-views";
import { AttendanceReport } from "./attendance-report";

export const metadata: Metadata = { title: "Attendance report" };

export default function AttendanceReportPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Attendance report</h1>
          <div className="mt-1 text-sm text-muted">Attendance for every student, built from QR check-ins and office marks.</div>
        </div>
        <div className="flex gap-2.5">
          <Button variant="secondary" className="font-semibold">
            Export Excel
          </Button>
          <Button>Download PDF</Button>
        </div>
      </div>
      <AttendanceViews />
      <AttendanceReport rows={attendanceReport} />
    </>
  );
}
