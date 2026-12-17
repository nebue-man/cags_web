import type { Metadata } from "next";
import { CourseTabs } from "./course-tabs";

export const metadata: Metadata = { title: "Courses" };

export default function HubCoursesPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[44px] font-normal leading-none">Courses</h1>
        <p className="mt-1.5 mb-0 text-[15px] text-muted">
          Browse every course, follow the ones you&apos;re enrolled in, and find your finished courses and certificates.
        </p>
      </div>
      <CourseTabs />
    </>
  );
}
