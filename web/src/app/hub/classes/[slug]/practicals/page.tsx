import type { Metadata } from "next";
import { enrolledCourse, practicalTopicsToBook, practicalsAlreadyBookedPerDay } from "@/lib/sample-data/hub";
import { PracticalBooking } from "./practical-booking";

export const metadata: Metadata = { title: "Practical sessions" };

export default function PracticalsPage() {
  return (
    <PracticalBooking
      topics={practicalTopicsToBook}
      alreadyBookedPerDay={practicalsAlreadyBookedPerDay}
      batchEndDate={enrolledCourse.batchEndDate}
    />
  );
}
