import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonClass } from "@/components/ui";
import { enrolledCourse } from "@/lib/sample-data/hub";
import { CourseSectionTabs } from "./section-tabs";

export function generateStaticParams() {
  return [{ slug: enrolledCourse.slug }];
}

/** Header and tabs shared by the four tabs of an enrolled course. */
export default async function EnrolledCourseLayout({ children, params }: LayoutProps<"/hub/classes/[slug]">) {
  const { slug } = await params;
  if (slug !== enrolledCourse.slug) notFound();
  const c = enrolledCourse;

  return (
    <>
      <div className="text-sm text-muted">
        <Link href="/hub/courses">Courses</Link> / Enrolled / {c.name}
      </div>
      <section className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-navy p-[26px] text-white">
        <div className="flex flex-col gap-2">
          <h1 className="m-0 font-serif text-[42px] font-normal leading-none">{c.name}</h1>
          <div className="text-sm text-mist">
            {c.batch} · {c.lecturer} · Course ends <b className="text-gold">{c.batchEndDate}</b>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-navy-2 px-[18px] py-3.5">
          <div>
            <div className="text-xs font-bold tracking-[0.08em] text-gold">NEXT ONLINE CLASS</div>
            <div className="mt-0.5 text-[15px] font-semibold">{c.nextOnlineClass}</div>
          </div>
          <a href="#" className={buttonClass("gold")}>
            Join online class
          </a>
        </div>
      </section>
      <CourseSectionTabs base={`/hub/classes/${slug}`} />
      {children}
    </>
  );
}
