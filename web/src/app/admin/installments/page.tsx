import type { Metadata } from "next";
import { Button, Card, Field, Select, TextInput } from "@/components/ui";

export const metadata: Metadata = { title: "Installment plans" };

const schedule = [
  { name: "Advance", share: "40%", due: "At registration" },
  { name: "Installment 1", share: "20%", due: "1 month after start" },
  { name: "Installment 2", share: "20%", due: "2 months after start" },
  { name: "Installment 3", share: "20%", due: "3 months after start" },
];

const due = [
  { id: "CAGS-0142", name: "Kavindi F.", when: "12 Jan" },
  { id: "CAGS-0761", name: "Ruwan J.", when: "15 Jan" },
  { id: "CAGS-1530", name: "Chathura D.", when: "Overdue 6 days", overdue: true },
];

export default function InstallmentPlansPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Installment plans</h1>
        <div className="mt-1 text-sm text-muted">
          Set the price, the advance and each installment for a course. Students pick the plan when they register.
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-5">
        <Card className="flex min-w-0 flex-[3_1_460px] flex-col gap-3.5 p-[22px]">
          <h2 className="m-0 text-[17px] font-bold">Plan for CAD Jewellery Designing</h2>
          <form className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3">
            <Field label="Course">
              <Select options={["CAD Jewellery Designing", "Trading Gemmology"]} />
            </Field>
            <Field label="Full price (LKR)">
              <TextInput defaultValue="[Fee]" />
            </Field>
            <Field label="Advance">
              <TextInput defaultValue="40%" />
            </Field>
            <Field label="Installments">
              <Select options={["3 monthly", "2 monthly", "4 monthly"]} />
            </Field>
          </form>

          <fieldset className="m-0 flex flex-col gap-3 rounded-2xl border border-line-soft p-4">
            <legend className="px-1.5 text-sm font-bold">
              Discount <span className="font-medium text-muted">(optional)</span>
            </legend>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
              <Field label="Discount type">
                <Select options={["Percentage (%)", "Fixed amount (LKR)", "No discount"]} />
              </Field>
              <Field label="Value">
                <TextInput defaultValue="10%" />
              </Field>
              <Field label="Applies to">
                <Select options={["Both plans", "Pay in full only", "Installment plan only"]} />
              </Field>
              <Field label="Valid until">
                <TextInput defaultValue="[date]" />
              </Field>
              <Field label="Discount name">
                <TextInput defaultValue="Early registration" />
              </Field>
              <Field label="Promo code">
                <TextInput placeholder="Optional, e.g. EARLY10" />
              </Field>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <div className="flex-[1_1_160px] rounded-xl bg-subtle px-3.5 py-2.5">
                <div className="text-xs text-muted">Full price</div>
                <div className="text-base font-bold">LKR [Fee]</div>
              </div>
              <div className="flex-[1_1_160px] rounded-xl bg-warn-bg px-3.5 py-2.5 text-warn">
                <div className="text-xs">Discount · 10%</div>
                <div className="text-base font-bold">− LKR [amount]</div>
              </div>
              <div className="flex-[1_1_160px] rounded-xl bg-info-bg px-3.5 py-2.5 text-info">
                <div className="text-xs">Price after discount</div>
                <div className="text-base font-bold">LKR [amount]</div>
              </div>
            </div>
          </fieldset>

          <div className="overflow-x-auto">
            <table className="data-table min-w-[480px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[34%]">Payment</th>
                  <th scope="col" className="w-1/5">Share</th>
                  <th scope="col" className="w-[22%]">Amount (after discount)</th>
                  <th scope="col" className="w-[24%]">Due</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((s) => (
                  <tr key={s.name}>
                    <th scope="row" className="font-bold">{s.name}</th>
                    <td>{s.share}</td>
                    <td>LKR [amount]</td>
                    <td>{s.due}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="[&>*]:border-t [&>*]:border-line-soft">
                  <th scope="row" className="font-bold">Total</th>
                  <td className="font-bold">100%</td>
                  <td className="font-bold">LKR [amount]</td>
                  <td className="text-muted">10% discount applied</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <label className="flex items-center gap-2.5 text-sm">
            <input type="checkbox" defaultChecked className="size-[18px] accent-primary" />
            Lock course access if an installment is 14+ days overdue
          </label>
          <Button className="h-[46px] self-start px-[22px]">Save plan</Button>
        </Card>

        <Card className="flex flex-[2_1_300px] flex-col gap-3 p-5">
          <h2 className="m-0 text-[17px] font-bold">Installments due</h2>
          {due.map((d) => (
            <div key={d.id} className="flex justify-between text-sm">
              <span>
                <b>{d.id}</b> · {d.name}
              </span>
              <span className={d.overdue ? "font-bold text-bad" : ""}>{d.when}</span>
            </div>
          ))}
          <Button variant="secondary" className="font-semibold">
            Send reminders
          </Button>
          <div className="border-t border-line-soft pt-2.5 text-xs text-muted">
            Installment payments also appear in Payments for confirmation.
          </div>
        </Card>
      </div>
    </>
  );
}
