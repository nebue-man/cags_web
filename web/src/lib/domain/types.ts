/**
 * Domain types, named after ../../../../GLOSSARY.md.
 * The UI port uses them with sample data; the database layer will implement the same shapes.
 */

export type StudentId = `CAGS-${string}`;

export type Gender = "Female" | "Male" | "Prefer not to say";

export const PROFESSIONS = [
  "Student",
  "Gem trader / dealer",
  "Jeweller",
  "Gem cutter / lapidary",
  "Private sector employee",
  "Government employee",
  "Self-employed / business owner",
  "Other",
] as const;
export type Profession = (typeof PROFESSIONS)[number];

export interface Student {
  id: StudentId;
  name: string;
  nic: string;
  mobile: string;
  email: string;
}

export type RegistrationStatus = "Pending" | "Approved" | "Rejected";

export interface Registration {
  ref: `REG-${string}`;
  name: string;
  nic: string;
  gender: Gender;
  profession: Profession;
  professionOther?: string;
  mobile: string;
  email: string;
  address: string;
  courseOfInterest: string | null;
  submitted: string;
  status: RegistrationStatus;
}

export type JobRole = "Lecturer" | "Office staff" | "Gate staff";
export type WorkArea =
  | "Scan QR & attendance"
  | "Course content & recordings"
  | "Practicals & results"
  | "Registrations & payments";

export interface StaffAccount {
  name: string;
  detail: string;
  role: JobRole;
  access: string;
  active: boolean;
}

export type ApprovalType =
  | "Recording"
  | "Practicals"
  | "Results"
  | "Attendance"
  | "Student"
  | "Assignment"
  | "Marks"
  | "Delete";

export type ApprovalState = "Waiting" | "Approved" | "Rejected" | "Stale";

export interface ApprovalRequest {
  id: number;
  type: ApprovalType;
  title: string;
  detail: string;
  by: string;
  when: string;
}

export type CourseMode = "Physical" | "Online" | "Online & physical";

export interface Course {
  slug: string;
  name: string;
  summary: string;
  length: string;
  hours: string;
  mode: string;
  nextIntake: string;
  hasPracticalTopics: boolean;
  popular?: boolean;
}

export type EnrollmentStatus = "Pending payment" | "Active" | "Finished" | "Cancelled";
export type EnrollmentFlag = "At risk" | "Behind schedule" | "Installment overdue" | "Locked";

export type SessionType = "Theory" | "Online" | "Practical";

export interface PracticalSlot {
  id: string;
  day: string;
  time: string;
  seatsLeft: number;
}

export interface PracticalTopicSlots {
  topic: number;
  slots: PracticalSlot[];
}

export interface CheckIn {
  course: string;
  sortKey: number;
  date: string;
  type: SessionType;
  order: number;
  session: string;
  how: string;
  present: boolean;
}

export type NotificationKind = "good" | "bad" | "info" | "warn";
export type NotificationTopic = "class" | "asg" | "results" | "pay";

export interface HubNotification {
  topic: NotificationTopic;
  kind: NotificationKind;
  title: string;
  body: string;
  when: string;
  unread: boolean;
  action?: { label: string; href: string };
}

export interface AttendanceReportRow {
  studentId: StudentId;
  name: string;
  course: string;
  batch: string;
  attended: number;
  total: number;
  finished: boolean;
}
