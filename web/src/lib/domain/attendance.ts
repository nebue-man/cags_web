import type { AttendanceReportRow } from "./types";

/** Under this Attendance % an Active Enrollment is flagged At risk (GLOSSARY.md). */
export const AT_RISK_BELOW_PCT = 75;

export type ReportStatus = "Completed" | "At risk" | "On track";

export function attendancePct(row: Pick<AttendanceReportRow, "attended" | "total">) {
  return row.total === 0 ? 0 : Math.round((row.attended / row.total) * 100);
}

export function reportStatus(row: AttendanceReportRow): ReportStatus {
  if (row.finished) return "Completed";
  return attendancePct(row) < AT_RISK_BELOW_PCT ? "At risk" : "On track";
}
