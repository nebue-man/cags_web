import Link from "next/link";
import type { Metadata } from "next";
import { Bar, Card, LinkButton, Pill } from "@/components/ui";
import { currentStudent, enrolledCourse } from "@/lib/sample-data/hub";

export const metadata: Metadata = { title: "Dashboard" };

const comingUp = [
  { dow: "TUE", day: 15, title: "Online class · Trading Gemmology", meta: "9:00 AM · join link in My classes", tone: "info" },
  { dow: "TUE", day: 15, title: "Practical · Topic 9", meta: "11:30 AM · Lab 1 · show your QR at the gate", tone: "info" },
  { dow: "FRI", day: 18, title: "Assignment 2 due", meta: "11:59 PM · Trading Gemmology", tone: "warn" },
] as const;

const attendance = [
  { course: "Trading Gemmology", label: "13 of 18 sessions", pct: 72 },
  { course: "CAD Jewellery Designing", label: "Starts [date]", pct: 0, muted: true },
  { course: "Master Gem Cutting", label: "6 of 6 days", pct: 100 },
];

const payments = [
  { course: "CAD Jewellery Designing", amount: "LKR [Fee]", date: "12 Dec", status: "Checking" },
  { course: "Trading Gemmology", amount: "LKR [Fee]", date: "24 Nov", status: "Paid" },
  { course: "Master Gem Cutting", amount: "LKR [Fee]", date: "2 Aug", status: "Paid" },
] as const;

const stats = [
  { label: "Enrolled courses", value: "2" },
  { label: "Finished courses", value: "1" },
  { label: "Attendance", value: "92%", className: "text-primary" },
  { label: "Payments due", value: "1", className: "text-warn-strong" },
];

export default function HubDashboardPage() {
  const firstName = currentStudent.name.split(" ")[0];
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-muted">Good evening, {firstName}</div>
          <h1 className="mt-1 mb-0 font-serif text-[44px] font-normal leading-none">Dashboard</h1>
        </div>
        <LinkButton href="/hub/courses">Browse &amp; enroll in courses</LinkButton>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-panel bg-card px-[18px] py-4">
            <div className="text-[13px] text-muted">{s.label}</div>
            <div className={`text-[26px] font-bold ${s.className ?? ""}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <Card className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <h2 className="m-0 text-[17px] font-bold">Coming up</h2>
          <Link href={`/hub/classes/${enrolledCourse.slug}`} className="text-sm font-bold no-underline">
            My classes
          </Link>
        </div>
        {comingUp.map((c, i) => (
          <div
            key={c.title}
            className={`flex items-center gap-3.5 py-2.5 ${i < comingUp.length - 1 ? "border-b border-line-soft" : ""}`}
          >
            <span
              className={`w-[52px] rounded-xl py-1.5 text-center font-bold leading-tight ${c.tone === "warn" ? "bg-warn-bg text-warn" : "bg-info-bg text-info"}`}
            >
              <span className="text-[11px]">{c.dow}</span>
              <br />
              {c.day}
            </span>
            <div className="flex-1">
              <div className="text-[15px] font-bold">{c.title}</div>
              <div className="text-[13px] text-muted">{c.meta}</div>
            </div>
          </div>
        ))}
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        <Card id="attendance" className="flex flex-[1_1_340px] flex-col gap-3.5 p-5">
          <h2 className="m-0 text-[17px] font-bold">Attendance</h2>
          <div className="flex items-center gap-2 rounded-xl bg-ok-bg px-3 py-2.5 text-[13px] font-semibold text-ok">
            Last check-in: today, 9:02 AM · QR scanned at Lab 1 gate
          </div>
          {attendance.map((a) => (
            <div key={a.course} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-sm">
                <b>{a.course}</b>
                <span className={a.muted ? "text-muted" : ""}>{a.label}</span>
              </div>
              <Bar pct={a.pct} />
            </div>
          ))}
        </Card>

        <Card id="payments" className="flex-[1_1_400px] overflow-x-auto">
          <h2 className="m-0 px-5 pt-5 pb-1.5 text-[17px] font-bold">Payments</h2>
          <table className="data-table min-w-[420px]">
            <thead>
              <tr>
                <th scope="col" className="w-[40%]">Course</th>
                <th scope="col" className="w-[22%]">Amount</th>
                <th scope="col" className="w-[18%]">Date</th>
                <th scope="col" className="w-[20%]">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.course}>
                  <td>{p.course}</td>
                  <td>{p.amount}</td>
                  <td>{p.date}</td>
                  <td>
                    <Pill tone={p.status === "Paid" ? "ok" : "warn"}>{p.status}</Pill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}
