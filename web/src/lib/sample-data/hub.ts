/**
 * Sample data for the CAGS Hub screens, copied from the prototype.
 * Replace these with database queries in the backend phase; the shapes come from ../domain/types.
 */
import type { CheckIn, HubNotification, PracticalTopicSlots, Student } from "../domain/types";

export const currentStudent: Student = {
  id: "CAGS-0142",
  name: "Kavindi Fernando",
  nic: "200012345678",
  mobile: "077 123 4567",
  email: "kavindi@example.com",
};

/** The enrolled course the course pages show. */
export const enrolledCourse = {
  slug: "trading-gemmology",
  name: "Trading Gemmology",
  batch: "Batch 38",
  lecturer: "Lecturer [Name]",
  batchEndDate: "31 Jan 2027",
  nextOnlineClass: "Tue 15 Dec · 9:00 AM",
};

export const notifications: HubNotification[] = [
  {
    topic: "asg",
    kind: "bad",
    title: "Upload failed — Assignment 2",
    body: "Your file was larger than 20 MB. Please upload a smaller PDF before Fri 18 Dec, 11:59 PM.",
    when: "10 min ago",
    unread: true,
    action: { label: "Try again", href: "/hub/classes/trading-gemmology/assignments" },
  },
  {
    topic: "class",
    kind: "info",
    title: "Online class in 1 hour",
    body: "Trading Gemmology · Tue 15 Dec · 9:00 AM. The join link is ready.",
    when: "1 h ago",
    unread: true,
    action: { label: "Join online class", href: "/hub/classes/trading-gemmology" },
  },
  {
    topic: "asg",
    kind: "good",
    title: "Assignment submitted",
    body: "Assignment 1 — Refractive index report was received on 3 Dec, 6:14 PM.",
    when: "3 Dec",
    unread: false,
  },
  {
    topic: "results",
    kind: "good",
    title: "New result published",
    body: "Assignment 1 — Refractive index report: 82 / 100.",
    when: "Yesterday",
    unread: true,
    action: { label: "View results", href: "/hub/results" },
  },
  {
    topic: "class",
    kind: "info",
    title: "Practical booking confirmed",
    body: "Topic 9 · Tue 15 Dec · 9:00 – 11:00 AM · Lab 1. Show your QR at the gate.",
    when: "Yesterday",
    unread: true,
    action: { label: "My practicals", href: "/hub/classes/trading-gemmology/practicals" },
  },
  {
    topic: "class",
    kind: "warn",
    title: "Recording removed tomorrow",
    body: "Online class — 8 Dec will no longer be available after 14 Dec.",
    when: "2 days ago",
    unread: false,
    action: { label: "Watch now", href: "/hub/classes/trading-gemmology/recordings" },
  },
  {
    topic: "pay",
    kind: "warn",
    title: "Installment due soon",
    body: "CAD Jewellery Designing · Installment 1 · due 12 Jan.",
    when: "2 days ago",
    unread: false,
    action: { label: "Pay now", href: "/hub/payments" },
  },
];

export const unreadNotificationCount = notifications.filter((n) => n.unread).length;

/** Practical topics still to book (Topics 1–8 are attended or booked). */
export const practicalTopicsToBook: PracticalTopicSlots[] = [
  {
    topic: 9,
    slots: [
      { id: "a", day: "Mon 14", time: "11:30 AM – 1:30 PM", seatsLeft: 5 },
      { id: "b", day: "Tue 15", time: "9:00 – 11:00 AM", seatsLeft: 18 },
      { id: "c", day: "Thu 17", time: "2:00 – 4:00 PM", seatsLeft: 0 },
    ],
  },
  {
    topic: 10,
    slots: [
      { id: "d", day: "Mon 14", time: "2:00 – 4:00 PM", seatsLeft: 22 },
      { id: "e", day: "Wed 16", time: "9:00 – 11:00 AM", seatsLeft: 30 },
    ],
  },
  {
    topic: 11,
    slots: [
      { id: "f", day: "Tue 15", time: "11:30 AM – 1:30 PM", seatsLeft: 9 },
      { id: "g", day: "Thu 17", time: "9:00 – 11:00 AM", seatsLeft: 40 },
      { id: "h", day: "Sat 19", time: "9:00 – 11:00 AM", seatsLeft: 61 },
    ],
  },
  {
    topic: 12,
    slots: [
      { id: "i", day: "Tue 15", time: "2:00 – 4:00 PM", seatsLeft: 14 },
      { id: "j", day: "Sat 19", time: "11:30 AM – 1:30 PM", seatsLeft: 58 },
    ],
  },
];

/** Practicals already booked per day, before the student picks more (Topic 8 on Mon 14). */
export const practicalsAlreadyBookedPerDay: Record<string, number> = { "Mon 14": 1 };

export const attendanceCourses = [
  { id: "tg", name: "Trading Gemmology", meta: "Theory 6 / 6 · Practicals 8 / 12", pct: 78, tag: "In progress" },
  { id: "cad", name: "CAD Jewellery Designing", meta: "Starts [date]", pct: 0, tag: "Not started" },
  { id: "cut", name: "Master Gem Cutting", meta: "6 / 6 days · finished", pct: 100, tag: "Finished" },
] as const;

export type AttendanceCourseId = (typeof attendanceCourses)[number]["id"];

export const checkIns: CheckIn[] = [
  { course: "tg", sortKey: 14, date: "Mon 14 Dec", type: "Practical", order: 108, session: "Topic 8", how: "QR · 9:02 AM", present: true },
  { course: "tg", sortKey: 11, date: "Fri 11 Dec", type: "Practical", order: 107, session: "Topic 7", how: "QR · 2:01 PM", present: true },
  { course: "tg", sortKey: 11, date: "Fri 11 Dec", type: "Practical", order: 106, session: "Topic 6", how: "QR · 11:28 AM", present: true },
  { course: "tg", sortKey: 10, date: "Thu 10 Dec", type: "Online", order: 7, session: "Online class · [Lesson title]", how: "Joined 8:58 AM", present: true },
  { course: "tg", sortKey: 9, date: "Wed 9 Dec", type: "Practical", order: 105, session: "Topic 5", how: "Marked by office", present: true },
  { course: "tg", sortKey: 8, date: "Tue 8 Dec", type: "Practical", order: 104, session: "Topic 4", how: "Not checked in", present: false },
  { course: "tg", sortKey: 3, date: "Thu 3 Dec", type: "Theory", order: 6, session: "Theory · Day 6", how: "QR · 8:55 AM", present: true },
  { course: "tg", sortKey: 2, date: "Wed 2 Dec", type: "Theory", order: 5, session: "Theory · Day 5", how: "QR · 8:51 AM", present: true },
  { course: "cut", sortKey: -100, date: "Sat 8 Aug", type: "Practical", order: 106, session: "Cutting · Day 6", how: "QR · 8:57 AM", present: true },
  { course: "cut", sortKey: -101, date: "Fri 7 Aug", type: "Practical", order: 105, session: "Cutting · Day 5", how: "QR · 9:01 AM", present: true },
  { course: "cut", sortKey: -102, date: "Thu 6 Aug", type: "Practical", order: 104, session: "Cutting · Day 4", how: "QR · 8:49 AM", present: true },
  { course: "cut", sortKey: -103, date: "Wed 5 Aug", type: "Theory", order: 3, session: "Theory · Day 3", how: "QR · 8:55 AM", present: true },
  { course: "cut", sortKey: -104, date: "Tue 4 Aug", type: "Theory", order: 2, session: "Theory · Day 2", how: "Marked by office", present: true },
  { course: "cut", sortKey: -105, date: "Mon 3 Aug", type: "Theory", order: 1, session: "Theory · Day 1", how: "QR · 8:52 AM", present: true },
];
