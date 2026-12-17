/** Sample data for the admin and staff screens, copied from the prototype. */
import type { ApprovalRequest, AttendanceReportRow } from "../domain/types";

export const approvalQueue: ApprovalRequest[] = [
  { id: 1, type: "Recording", title: "Upload recording — Online class 15 Dec", detail: "Trading Gemmology · Batch 38 · remove after 7 days · watch only", by: "Nimal · Lecturer", when: "10 min ago" },
  { id: 2, type: "Practicals", title: "Add 2 practical slots — Topic 10", detail: "Mon 21 Dec 9:00 (70 seats) · Wed 23 Dec 2:00 (30 seats)", by: "Nimal · Lecturer", when: "25 min ago" },
  { id: 3, type: "Results", title: "Publish marks — Assignment 1", detail: "61 students · Trading Gemmology · Batch 38", by: "Nimal · Lecturer", when: "1 h ago" },
  { id: 4, type: "Attendance", title: "Change attendance — CAGS-1877", detail: 'Topic 8 · Absent → Present · "QR phone battery dead, signed register"', by: "Sanduni · Office", when: "2 h ago" },
  { id: 5, type: "Student", title: "Create profile & send credentials — REG-2026-0418", detail: "Kavindi Fernando · NIC 200012345678 · NIC check passed", by: "Sanduni · Office", when: "3 h ago" },
  { id: 6, type: "Delete", title: "Delete study material — Lesson 2.pdf", detail: "Trading Gemmology · Batch 38 · reason: replaced by new version", by: "Nimal · Lecturer", when: "Yesterday" },
];

export const attendanceReport: AttendanceReportRow[] = [
  { studentId: "CAGS-0142", name: "Kavindi Fernando", course: "Trading Gemmology", batch: "38", attended: 14, total: 18, finished: false },
  { studentId: "CAGS-0761", name: "Ruwan Jayasinghe", course: "Trading Gemmology", batch: "38", attended: 18, total: 18, finished: true },
  { studentId: "CAGS-1530", name: "Chathura Dissanayake", course: "Trading Gemmology", batch: "38", attended: 9, total: 18, finished: false },
  { studentId: "CAGS-1877", name: "Hiruni Gunasekara", course: "Trading Gemmology", batch: "39", attended: 7, total: 12, finished: false },
  { studentId: "CAGS-2205", name: "Malith Senanayake", course: "Trading Gemmology", batch: "39", attended: 11, total: 12, finished: false },
  { studentId: "CAGS-2311", name: "Dinuka Rathnayake", course: "Trading Gemmology", batch: "39", attended: 4, total: 12, finished: false },
  { studentId: "CAGS-0417", name: "Nuwan Perera", course: "CAD Jewellery", batch: "C-2", attended: 10, total: 12, finished: false },
  { studentId: "CAGS-0988", name: "Shalini Rajan", course: "CAD Jewellery", batch: "C-2", attended: 12, total: 12, finished: true },
  { studentId: "CAGS-0142", name: "Kavindi Fernando", course: "Master Gem Cutting", batch: "G-5", attended: 6, total: 6, finished: true },
  { studentId: "CAGS-0333", name: "Mohamed Rizwan", course: "Master Gem Cutting", batch: "G-5", attended: 4, total: 6, finished: false },
];
