"use client";

import { useState, type ReactNode } from "react";
import { Card, Chip, Pill, cx, type Tone } from "@/components/ui";

type Status = "To check" | "Confirmed" | "Overdue" | "Rejected";
type Tab = Status | "All";

interface PaymentRow {
  id: string;
  student: string;
  studentId: string;
  course: string;
  batch: string;
  type: string;
  share: string;
  method: string | null;
  methodNote?: ReactNode;
  submitted: string | null;
  due?: string;
  status: Status;
  statusLabel: string;
  checkedBy?: { who: string; note: ReactNode };
}

const rows: PaymentRow[] = [
  { id: "PAY-1048", student: "Kavindi Fernando", studentId: "CAGS-0142", course: "CAD Jewellery", batch: "Batch [no]", type: "Installment 1 of 3", share: "20% of fee", method: "Bank slip", methodNote: <><a href="#">View slip</a> · BOC</>, submitted: "15 Dec, 9:42 AM", due: "Due 12 Jan", status: "To check", statusLabel: "To check" },
  { id: "PAY-1047", student: "Ruwan Jayasinghe", studentId: "CAGS-0761", course: "Geuda Heat", batch: "Batch [no]", type: "Full payment", share: "Enrollment", method: "Card", methodNote: "Txn [ref no.]", submitted: "15 Dec, 8:10 AM", status: "To check", statusLabel: "To check" },
  { id: "PAY-1046", student: "Isuru Bandara", studentId: "CAGS-2537", course: "Trading Gemmology", batch: "Batch 39", type: "Advance", share: "40% of fee", method: "Office", methodNote: "Receipt [no.]", submitted: "14 Dec, 3:25 PM", status: "To check", statusLabel: "To check" },
  { id: "PAY-1041", student: "Chathura Dissanayake", studentId: "CAGS-1530", course: "Trading Gemmology", batch: "Batch 38", type: "Installment 2 of 3", share: "20% of fee", method: null, submitted: null, due: "Due 9 Dec", status: "Overdue", statusLabel: "Overdue 6 days" },
  { id: "PAY-1039", student: "Kavindi Fernando", studentId: "CAGS-0142", course: "CAD Jewellery", batch: "Batch [no]", type: "Advance", share: "40% of fee", method: "Card", methodNote: "Txn [ref no.]", submitted: "12 Dec, 7:05 PM", status: "Confirmed", statusLabel: "Confirmed", checkedBy: { who: "Admin", note: <>12 Dec, 8:14 PM · <a href="#">Receipt</a></> } },
  { id: "PAY-1032", student: "Dinuka Rathnayake", studentId: "CAGS-2311", course: "Trading Gemmology", batch: "Batch 39", type: "Full payment", share: "Enrollment", method: "Bank slip", methodNote: <a href="#">View slip</a>, submitted: "10 Dec, 11:30 AM", status: "Rejected", statusLabel: "Rejected", checkedBy: { who: "Sanduni → Admin", note: "\u201cAmount doesn't match\u201d" } },
];

const statusTone: Record<Status, Tone> = { "To check": "warn", Confirmed: "ok", Overdue: "bad", Rejected: "neutral" };
const tabs: Tab[] = ["To check", "Confirmed", "Overdue", "Rejected", "All"];
const SELECTED = "PAY-1048";

const sub = "text-xs font-medium text-muted";
const small = "inline-flex h-[34px] cursor-pointer items-center rounded-full px-3 text-xs whitespace-nowrap";

export function PaymentsTable() {
  const [tab, setTab] = useState<Tab>("To check");
  const shown = rows.filter((r) => tab === "All" || r.status === tab);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        {tabs.map((t) => (
          <Chip key={t} on={tab === t} size="md" onClick={() => setTab(t)}>
            {t === "To check" ? "To check (5)" : t}
          </Chip>
        ))}
        <label className="ml-auto flex">
          <span className="sr-only">Method</span>
          <select className="h-10 rounded-full border border-line bg-card px-3.5 text-[13px]">
            <option>All methods</option>
            <option>Card</option>
            <option>Bank slip</option>
            <option>Office</option>
          </select>
        </label>
        <label className="flex">
          <span className="sr-only">Search</span>
          <input
            type="search"
            placeholder="Student ID, name or payment ID"
            className="h-10 w-60 rounded-full border border-line bg-card px-4 text-[13px]"
          />
        </label>
      </div>

      <Card className="overflow-x-auto">
        <table className="data-table min-w-[900px] text-[13px] [&_td]:px-2 [&_td]:py-2.5 [&_th]:px-2 [&_th]:py-2.5 [&_th:first-child]:pl-4">
          <thead>
            <tr className="[&_th]:whitespace-nowrap">
              <th scope="col" className="w-[9%]">Payment ID</th>
              <th scope="col" className="w-[14%]">Student</th>
              <th scope="col" className="w-[13%]">Course · batch</th>
              <th scope="col" className="w-[12%]">Payment type</th>
              <th scope="col" className="w-[8%] text-right!">Amount (LKR)</th>
              <th scope="col" className="w-[13%]">Method · reference</th>
              <th scope="col" className="w-[11%]">Submitted · due</th>
              <th scope="col" className="w-[9%]">Status</th>
              <th scope="col" className="w-[11%]">Action · checked by</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const bg = r.id === SELECTED ? "bg-page" : "";
              return (
                <tr key={r.id} className={cx(bg, "[&>*]:bg-inherit")}>
                  <th scope="row" className="font-bold">{r.id}</th>
                  <td>
                    <b>{r.student}</b>
                    <div className={sub}>{r.studentId}</div>
                  </td>
                  <td>
                    {r.course}
                    <div className={sub}>{r.batch}</div>
                  </td>
                  <td>
                    {r.type}
                    <div className={sub}>{r.share}</div>
                  </td>
                  <td className="text-right font-bold">[amount]</td>
                  <td className={r.method ? "" : "text-muted"}>
                    {r.method ?? "Not paid yet"}
                    {r.methodNote && <div className={sub}>{r.methodNote}</div>}
                  </td>
                  <td>
                    {r.submitted ?? <span className="text-muted">Not submitted</span>}
                    {r.due && <div className={r.status === "Overdue" ? "text-xs font-bold text-bad" : sub}>{r.due}</div>}
                  </td>
                  <td>
                    <Pill tone={statusTone[r.status]}>{r.statusLabel}</Pill>
                  </td>
                  <td>
                    {r.status === "To check" && (
                      <div className="flex flex-col items-start gap-1.5">
                        <button type="button" className={cx(small, "border-none bg-primary font-bold text-white")}>Confirm</button>
                        <button type="button" className={cx(small, "border border-line bg-card font-semibold text-navy")}>Reject</button>
                      </div>
                    )}
                    {r.status === "Overdue" && (
                      <button type="button" className={cx(small, "border border-line bg-card font-semibold text-navy")}>Send reminder</button>
                    )}
                    {r.checkedBy && (
                      <>
                        {r.checkedBy.who}
                        <div className={sub}>{r.checkedBy.note}</div>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}
