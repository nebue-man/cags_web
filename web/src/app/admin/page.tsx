import Link from "next/link";
import type { Metadata } from "next";
import { Bar, Card, LinkButton, Pill, type Tone } from "@/components/ui";

export const metadata: Metadata = { title: "Admin dashboard" };

const tiles = [
  { href: "/admin/students", label: "Students", value: "2,536", className: "" },
  { href: "/admin/registrations", label: "Registrations to review", value: "12", className: "text-primary" },
  { href: "/admin/payments", label: "Payments to check", value: "5", className: "text-primary" },
  { href: "/admin/installments", label: "Installments overdue", value: "3", className: "text-bad" },
];

const today = [
  { time: "9:00 – 11:00 AM", session: "Trading Gemmology · Practical Topic 8 · Lab 1", in: 53, of: 70 },
  { time: "9:00 AM – 4:00 PM", session: "CAD Jewellery · Class 3 · Lab 2", in: 27, of: 30 },
  { time: "11:30 AM – 1:30 PM", session: "Trading Gemmology · Practical Topic 9 · Lab 1", in: 0, of: 65 },
];

const attention: Array<{ href: string; label: string; count: number; tone: Tone }> = [
  { href: "/admin/assignments", label: "Assignment 1 to grade", count: 61, tone: "warn" },
  { href: "/admin/practical-slots", label: "Students behind on practicals", count: 7, tone: "bad" },
  { href: "/admin/recordings", label: "Recordings removed tomorrow", count: 1, tone: "neutral" },
];

export default function AdminDashboardPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-muted">Monday, 14 December 2026</div>
          <h1 className="mt-1 mb-0 font-serif text-[40px] font-normal leading-none">Dashboard</h1>
        </div>
        <LinkButton href="/gate" variant="dark" className="h-[46px] px-5">
          Open QR gate scanner
        </LinkButton>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-panel bg-card px-[18px] py-4 text-navy no-underline hover:text-navy">
            <div className="text-[13px] text-muted">{t.label}</div>
            <div className={`text-[26px] font-bold ${t.className}`}>{t.value}</div>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-5">
        <Card className="min-w-0 flex-[3_1_460px] overflow-x-auto">
          <div className="flex items-center justify-between px-5 pt-5 pb-1.5">
            <h2 className="m-0 text-[17px] font-bold">Today&apos;s classes &amp; practicals</h2>
            <Link href="/admin/attendance" className="text-sm font-bold no-underline">
              Attendance
            </Link>
          </div>
          <table className="data-table min-w-[560px]">
            <thead>
              <tr>
                <th scope="col" className="w-[24%]">Time</th>
                <th scope="col" className="w-[40%]">Session</th>
                <th scope="col" className="w-[36%]">Checked in</th>
              </tr>
            </thead>
            <tbody>
              {today.map((s) => (
                <tr key={s.session}>
                  <td>{s.time}</td>
                  <td className="font-semibold">{s.session}</td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1">
                        <Bar pct={Math.round((s.in / s.of) * 100)} />
                      </div>
                      <span className="text-[13px] whitespace-nowrap">
                        {s.in} / {s.of}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="flex flex-[2_1_300px] flex-col gap-3 p-5">
          <h2 className="m-0 text-[17px] font-bold">Needs attention</h2>
          {attention.map((a) => (
            <Link key={a.label} href={a.href} className="flex justify-between text-sm text-navy no-underline hover:text-navy">
              <span>{a.label}</span>
              <Pill tone={a.tone}>{a.count}</Pill>
            </Link>
          ))}
          <div className="border-t border-line-soft pt-2.5 text-xs text-muted">
            Completed this week: 24 students finished a course — certificates issued automatically.
          </div>
        </Card>
      </div>
    </>
  );
}
