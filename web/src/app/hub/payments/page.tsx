import type { Metadata } from "next";
import { Bar, Card, Pill, buttonClass } from "@/components/ui";

export const metadata: Metadata = { title: "Payments" };

const installments = [
  { label: "Advance · 40%", due: "12 Dec", state: "paid" },
  { label: "Installment 1 · 20%", due: "12 Jan", state: "due" },
  { label: "Installment 2 · 20%", due: "12 Feb", state: "upcoming" },
  { label: "Installment 3 · 20%", due: "12 Mar", state: "upcoming" },
] as const;

const paidInFull = [
  { course: "Trading Gemmology", meta: "Paid in full · 24 Nov · LKR [Fee]" },
  { course: "Master Gem Cutting", meta: "Paid in full · 2 Aug · LKR [Fee]" },
];

export default function HubPaymentsPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[44px] font-normal leading-none">Payments</h1>
        <p className="mt-1.5 mb-0 text-[15px] text-muted">Your course fees, installment plans and receipts.</p>
      </div>

      <Card className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <h2 className="m-0 text-[19px] font-bold">CAD Jewellery Designing</h2>
            <div className="mt-1 text-[13px] text-muted">
              Installment plan · advance + 3 monthly payments · total LKR [Fee]
            </div>
          </div>
          <Pill tone="warn" size="lg" className="self-start">Next due 12 Jan</Pill>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <Bar pct={40} />
          </div>
          <span className="text-sm font-bold whitespace-nowrap">40% paid</span>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[520px]">
            <thead>
              <tr>
                <th scope="col" className="w-[30%]">Payment</th>
                <th scope="col" className="w-[22%]">Amount</th>
                <th scope="col" className="w-[22%]">Due</th>
                <th scope="col" className="w-[26%]">Status</th>
              </tr>
            </thead>
            <tbody>
              {installments.map((i) => (
                <tr key={i.label}>
                  <th scope="row" className="font-semibold">{i.label}</th>
                  <td>LKR [amount]</td>
                  <td>{i.due}</td>
                  <td className={i.state === "upcoming" ? "text-muted" : ""}>
                    {i.state === "paid" && <Pill tone="ok">Paid · receipt</Pill>}
                    {i.state === "due" && (
                      <a href="#" className={buttonClass("primary", "sm", "h-9")}>
                        Pay now
                      </a>
                    )}
                    {i.state === "upcoming" && "Upcoming"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-[13px] text-muted">We&apos;ll remind you by SMS 3 days before each due date.</div>
      </Card>

      {paidInFull.map((p) => (
        <Card key={p.course} className="flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="m-0 text-[17px] font-bold">{p.course}</h2>
            <div className="mt-1 text-[13px] text-muted">{p.meta}</div>
          </div>
          <a href="#" className={buttonClass("secondary", "sm", "font-semibold")}>
            Download receipt
          </a>
        </Card>
      ))}
    </>
  );
}
