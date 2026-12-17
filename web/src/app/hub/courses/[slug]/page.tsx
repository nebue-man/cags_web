import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Card } from "@/components/ui";
import { courses, findCourse } from "@/lib/sample-data/courses";
import { EnrollForm } from "./enroll-form";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hub/courses/[slug]">): Promise<Metadata> {
  const course = findCourse((await params).slug);
  return { title: course ? `${course.name} · Register & pay` : "Course" };
}

export default async function EnrollPage({ params }: PageProps<"/hub/courses/[slug]">) {
  const course = findCourse((await params).slug);
  if (!course) notFound();

  const mode = course.mode === "physical" ? "Physical · Malabe" : course.mode.charAt(0).toUpperCase() + course.mode.slice(1);
  const facts = [course.length, course.hours, mode].filter(Boolean);

  return (
    <>
      <div className="text-sm text-muted">
        <Link href="/hub/courses">Courses</Link> / {course.name}
      </div>
      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[999_1_380px] flex-col gap-[18px]">
          <section className="flex flex-col gap-3 rounded-card bg-navy p-7 text-white">
            <h1 className="m-0 font-serif text-[44px] font-normal leading-none">{course.name}</h1>
            <p className="m-0 text-[15px] leading-relaxed text-mist">{course.summary}</p>
            <div className="flex flex-wrap gap-2">
              {facts.map((f) => (
                <span key={f} className="rounded-full bg-navy-2 px-3 py-1.5 text-[13px] font-semibold">
                  {f}
                </span>
              ))}
            </div>
          </section>
          <Card className="flex flex-col gap-3 p-6">
            <h2 className="m-0 text-[17px] font-bold">What&apos;s included</h2>
            <ul className="m-0 list-disc pl-5 text-sm leading-[1.9] text-ink-2">
              <li>Class timetable and lecture times in your Hub</li>
              <li>Study materials to download</li>
              <li>Online class links for any virtual sessions</li>
              <li>Attendance tracking and a CAGS certificate on completion</li>
            </ul>
          </Card>
          <Card className="flex flex-col gap-2.5 p-6">
            <h2 className="m-0 text-[17px] font-bold">How enrollment works</h2>
            <div className="text-sm leading-[1.7] text-ink-2">
              1. Choose a batch and pay here. 2. The office checks your payment. 3. You&apos;re enrolled — the course
              moves to <b>Enrolled</b> and you get an email.
            </div>
          </Card>
        </div>
        <EnrollForm courseName={course.name} />
      </div>
    </>
  );
}
