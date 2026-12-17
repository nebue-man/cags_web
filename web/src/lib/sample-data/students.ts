import type { EnrollmentStatus, Student } from "../domain/types";

export interface StudentRecord extends Student {
  enrollments: Array<{
    course: string;
    batch: string;
    mode: string;
    payment: string;
    paymentPending?: boolean;
    progress: string;
    status: EnrollmentStatus;
    statusLabel: string;
  }>;
  /** Practical topics 1–12: attended, booked, or not yet. */
  practicals: { course: string; attended: number; booked: number; noShows: number; total: number };
  activity: Array<{ what: string; when: string }>;
}

/** Full student records for the admin student page. Only CAGS-0142 is sampled in the prototype. */
export const studentRecords: Record<string, StudentRecord> = {
  "CAGS-0142": {
    id: "CAGS-0142",
    name: "Kavindi Fernando",
    nic: "200012345678",
    mobile: "077 123 4567",
    email: "kavindi@example.com",
    enrollments: [
      { course: "Trading Gemmology", batch: "38", mode: "Physical", payment: "Paid in full", progress: "Practicals 7 / 12", status: "Active", statusLabel: "Active" },
      { course: "CAD Jewellery Designing", batch: "[no]", mode: "Physical", payment: "Pending", paymentPending: true, progress: "Starts [date]", status: "Pending payment", statusLabel: "Pending payment" },
      { course: "Master Gem Cutting", batch: "[no]", mode: "Physical", payment: "Paid in full", progress: "6 / 6 days", status: "Finished", statusLabel: "Finished · certificate issued" },
    ],
    practicals: { course: "Trading Gemmology", attended: 7, booked: 2, noShows: 0, total: 12 },
    activity: [
      { what: "Booked Topic 8 and Topic 9", when: "Today" },
      { what: "Enrolled in CAD Jewellery Designing", when: "3 days ago" },
      { what: "Checked in by QR at Lab 1 gate · Topic 7 · 9:02 AM", when: "5 Dec" },
      { what: "Account created · NIC verified unique", when: "Mar 2026" },
    ],
  },
};
