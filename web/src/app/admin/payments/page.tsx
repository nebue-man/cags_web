import type { Metadata } from "next";
import { Button, Card } from "@/components/ui";
import { PaymentsTable } from "./payments-table";

export const metadata: Metadata = { title: "Payments" };

const tiles = [
  { label: "To check", value: "5", className: "text-warn-strong" },
  { label: "Confirmed this month", value: "142", className: "text-ok" },
  { label: "Installments overdue", value: "3", className: "text-bad" },
];

const selected = [
  ["Plan", "Advance 40% + 3 × 20% monthly"],
  ["Paid so far", "40% · advance (PAY-1039)"],
  ["This payment", "LKR [amount] · due 12 Jan"],
  ["Bank", "BOC · transfer ref [no.]"],
  ["Student note", "\u201cPaying early for January.\u201d"],
];

export default function AdminPaymentsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Payments</h1>
          <div className="mt-1 text-sm text-muted">
            Every payment with all its details. Confirm a payment to enroll the student or mark the installment paid.
          </div>
        </div>
        <Button variant="secondary" className="font-semibold">
          Export to Excel
        </Button>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-panel bg-card px-[18px] py-4">
            <div className="text-[13px] text-muted">{t.label}</div>
            <div className={`text-[26px] font-bold ${t.className}`}>{t.value}</div>
          </div>
        ))}
        <div className="rounded-panel bg-card px-[18px] py-4">
          <div className="text-[13px] text-muted">Received this month</div>
          <div className="mt-1 text-[22px] font-bold">LKR [total]</div>
        </div>
      </div>

      <PaymentsTable />

      <Card className="flex flex-wrap items-start gap-6 p-[22px]">
        <div className="flex flex-[1_1_320px] flex-col gap-3">
          <div className="text-xs font-bold tracking-[0.1em] text-primary">SELECTED · PAY-1048</div>
          <h2 className="m-0 text-[19px] font-bold">Kavindi Fernando → CAD Jewellery · Installment 1 of 3</h2>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            {selected.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted">{k}</dt>
                <dd className="m-0">{v}</dd>
              </div>
            ))}
          </dl>
          <label className="flex items-center gap-2.5 text-sm">
            <input type="checkbox" defaultChecked className="size-[18px] accent-primary" />
            Amount on slip matches this installment
          </label>
          <div className="flex flex-wrap gap-2.5">
            <Button className="h-[46px] px-[22px]">Confirm payment</Button>
            <Button variant="secondary" className="h-[46px] font-semibold">
              Ask to re-upload
            </Button>
          </div>
        </div>
        <div className="flex aspect-[4/3] flex-[1_1_300px] items-center justify-center rounded-[14px] bg-page text-[13px] text-muted">
          Uploaded bank slip
        </div>
      </Card>
    </>
  );
}
