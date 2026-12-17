import type { Metadata } from "next";
import Link from "next/link";
import { Card, LinkButton } from "@/components/ui";

export const metadata: Metadata = { title: "Staff dashboard" };

const sessions = [
  { time: "9:00 – 11:00 AM", session: "Trading Gemmology · Practical Topic 8 · Lab 1", checkedIn: "53 / 70" },
  { time: "11:30 AM – 1:30 PM", session: "Trading Gemmology · Practical Topic 9 · Lab 1", checkedIn: "0 / 65" },
];

const quickActions = ["Upload a recording", "Open an assignment", "Add practical slots", "Enter marks"];

const tile = "rounded-panel bg-card px-[18px] py-4 text-navy no-underline hover:text-navy";

export default function StaffDashboardPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-muted">Good morning, Nimal</div>
          <h1 className="mt-1 mb-0 font-serif text-[40px] font-normal leading-none">Staff dashboard</h1>
        </div>
        <LinkButton href="/gate" variant="dark" className="h-[46px] px-5 text-sm">
          Open QR gate scanner
        </LinkButton>
      </div>

      <div className="rounded-2xl bg-info-bg px-[18px] py-3.5 text-sm text-info">
        You can scan QR codes and view records directly. Anything you add, change or delete goes to the admin for
        approval first.
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        <div className={tile}>
          <div className="text-[13px] text-muted">My classes today</div>
          <div className="text-[26px] font-bold">2</div>
        </div>
        <Link href="/staff/requests" className={tile}>
          <div className="text-[13px] text-muted">Waiting for approval</div>
          <div className="text-[26px] font-bold text-warn-strong">3</div>
        </Link>
        <Link href="/staff/requests" className={tile}>
          <div className="text-[13px] text-muted">Approved this week</div>
          <div className="text-[26px] font-bold text-ok">9</div>
        </Link>
      </div>

      <Card className="overflow-x-auto">
        <h2 className="m-0 px-5 pt-5 pb-1.5 text-[17px] font-bold">My sessions today</h2>
        <table className="data-table min-w-[560px]">
          <thead>
            <tr>
              <th scope="col" className="w-[24%]">Time</th>
              <th scope="col" className="w-[46%]">Session</th>
              <th scope="col" className="w-[30%]">Checked in by QR</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.time}>
                <td>{s.time}</td>
                <td className="font-semibold">{s.session}</td>
                <td>{s.checkedIn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card className="flex flex-col gap-3 p-5">
        <h2 className="m-0 text-[17px] font-bold">Quick actions</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2.5">
          {quickActions.map((a) => (
            <Link
              key={a}
              href="/staff/submit"
              className="rounded-[14px] bg-subtle px-4 py-3.5 text-sm font-semibold text-navy no-underline hover:text-navy"
            >
              {a} →
            </Link>
          ))}
        </div>
      </Card>
    </>
  );
}
