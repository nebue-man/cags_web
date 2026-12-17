import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button, Card, Pill, cx, type Tone } from "@/components/ui";
import type { EnrollmentStatus } from "@/lib/domain/types";
import { studentRecords } from "@/lib/sample-data/students";

export function generateStaticParams() {
  return Object.keys(studentRecords).map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/admin/students/[id]">): Promise<Metadata> {
  const s = studentRecords[(await params).id];
  return { title: s ? `${s.name} · Student record` : "Student record" };
}

const statusTone: Record<EnrollmentStatus, Tone> = {
  "Pending payment": "warn",
  Active: "info",
  Finished: "ok",
  Cancelled: "neutral",
};

export default async function StudentRecordPage({ params }: PageProps<"/admin/students/[id]">) {
  const { id } = await params;
  const s = studentRecords[id];
  if (!s) notFound();

  const p = s.practicals;
  const topics = Array.from({ length: p.total }, (_, i) => i + 1);

  return (
    <>
      <div className="text-sm text-muted">
        <Link href="/admin/students">Students</Link> / {s.id.replace("CAGS-", "")}
      </div>

      <Card className="flex flex-wrap items-center gap-6 p-6">
        <div className="flex size-20 items-center justify-center rounded-full bg-info-bg text-xs text-muted">Photo</div>
        <div className="flex flex-[1_1_260px] flex-col gap-1.5">
          <h1 className="m-0 font-serif text-[38px] font-normal leading-none">{s.name}</h1>
          <div className="text-sm text-muted">
            Student ID <b className="text-primary">{s.id}</b> · NIC {s.nic} · {s.mobile} · {s.email}
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" className="px-4 font-semibold">Reset QR</Button>
          <Button variant="secondary" className="px-4 font-semibold">Record payment</Button>
          <Button>+ Enroll in course</Button>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-2">
          <h2 className="m-0 text-[17px] font-bold">Enrollments ({s.enrollments.length})</h2>
          <span className="text-[13px] text-muted">One student record · many courses</span>
        </div>
        <table className="data-table min-w-[760px]">
          <thead>
            <tr>
              <th scope="col" className="w-[26%]">Course</th>
              <th scope="col" className="w-[12%]">Batch</th>
              <th scope="col" className="w-[12%]">Mode</th>
              <th scope="col" className="w-[16%]">Payment</th>
              <th scope="col" className="w-[18%]">Progress</th>
              <th scope="col" className="w-[16%]">Status</th>
            </tr>
          </thead>
          <tbody>
            {s.enrollments.map((e) => (
              <tr key={e.course}>
                <th scope="row" className="font-bold">{e.course}</th>
                <td>{e.batch}</td>
                <td>{e.mode}</td>
                <td className={e.paymentPending ? "font-semibold text-warn-strong" : ""}>{e.payment}</td>
                <td>{e.progress}</td>
                <td>
                  <Pill tone={statusTone[e.status]} className="py-[5px]">{e.statusLabel}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="flex flex-wrap items-start gap-[22px]">
        <Card className="flex flex-[1_1_340px] flex-col gap-3 p-5">
          <h2 className="m-0 text-[17px] font-bold">Practical attendance · {p.course}</h2>
          <div className="grid grid-cols-6 gap-1.5">
            {topics.map((n) => (
              <span
                key={n}
                className={cx(
                  "flex h-9 items-center justify-center rounded-lg text-[13px] font-bold",
                  n <= p.attended && "bg-primary text-white",
                  n > p.attended && n <= p.attended + p.booked && "border-[1.5px] border-dashed border-primary text-primary",
                  n > p.attended + p.booked && "bg-line-soft text-muted",
                )}
              >
                {n}
              </span>
            ))}
          </div>
          <div className="text-[13px] text-muted">
            Attended {p.attended} · booked {p.booked} · no-shows {p.noShows} · updated live from QR scans
          </div>
        </Card>

        <Card className="flex flex-[1_1_340px] flex-col gap-3 p-5">
          <h2 className="m-0 text-[17px] font-bold">Activity</h2>
          {s.activity.map((a) => (
            <div key={a.what} className="flex justify-between gap-3 text-sm">
              <span>{a.what}</span>
              <span className="whitespace-nowrap text-muted">{a.when}</span>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}
