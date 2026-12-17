"use client";

import { useState } from "react";
import { RadioCard } from "@/components/radio-card";
import { Button, LinkButton } from "@/components/ui";

type Plan = "full" | "inst";
type Method = "card" | "slip" | "office";

const plans: Array<[Plan, string, string]> = [
  ["full", "Pay in full", "One payment"],
  ["inst", "Advance + installments", "40% now, then 3 monthly payments"],
];

const methods: Array<[Method, string, string]> = [
  ["card", "Pay online by card", "Instant — office confirms quickly"],
  ["slip", "Bank transfer", "Upload your payment slip"],
  ["office", "Pay at the office", "Malabe campus, then office confirms"],
];

export function EnrollForm({ courseName }: { courseName: string }) {
  const [plan, setPlan] = useState<Plan>("inst");
  const [method, setMethod] = useState<Method>("card");
  const [sent, setSent] = useState(false);

  const cta = plan === "inst" ? "Pay advance & register" : method === "card" ? "Register & pay now" : "Register for course";

  return (
    <aside className="flex flex-[1_1_300px] flex-col gap-4 rounded-card bg-card p-6 shadow-[0_20px_50px_rgba(23,25,58,0.08)]">
      {!sent ? (
        <>
          <div>
            <div className="text-[13px] text-muted">Course fee</div>
            <div className="text-[28px] font-bold">LKR [Fee]</div>
            <div className="text-[13px] text-muted">or pay in installments</div>
          </div>

          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Batch
            <select className="h-[46px] rounded-xl border border-line bg-card px-3 text-sm font-normal">
              <option>Batch [no] · starts [date]</option>
              <option>Batch [no] · starts [date]</option>
            </select>
          </label>

          <div role="radiogroup" aria-label="Payment plan" className="flex flex-col gap-2">
            <div className="text-[13px] font-semibold">Payment plan</div>
            {plans.map(([id, label, note]) => (
              <RadioCard key={id} label={label} note={note} selected={plan === id} onSelect={() => setPlan(id)} />
            ))}
          </div>

          {plan === "inst" && (
            <div className="rounded-[14px] bg-page px-3.5 py-3 text-[13px] leading-[1.8] text-ink-2">
              <b>Today:</b> advance 40% · LKR [amount]
              <br />
              Installment 1 · 20% · due [date]
              <br />
              Installment 2 · 20% · due [date]
              <br />
              Installment 3 · 20% · due [date]
            </div>
          )}

          <div role="radiogroup" aria-label="Payment method" className="flex flex-col gap-2">
            <div className="text-[13px] font-semibold">Payment method</div>
            {methods.map(([id, label, note]) => (
              <RadioCard key={id} label={label} note={note} selected={method === id} onSelect={() => setMethod(id)} />
            ))}
          </div>

          {method === "slip" && (
            <div className="rounded-[14px] border-[1.5px] border-dashed border-radio p-4 text-center text-[13px] text-muted">
              Bank: [Bank name] · Acc: [Account no.]
              <br />
              <Button variant="secondary" size="sm" className="mt-2.5 font-semibold">
                Upload payment slip
              </Button>
            </div>
          )}

          <Button size="lg" className="h-[52px] text-base" onClick={() => setSent(true)}>
            {cta}
          </Button>
        </>
      ) : (
        <>
          <div className="flex size-14 items-center justify-center rounded-full bg-warn-bg">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9A7A22" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </div>
          <h2 className="m-0 font-serif text-[32px] font-normal">Registration submitted</h2>
          <p className="m-0 text-sm leading-relaxed text-ink-2">
            The office is checking your payment. Once confirmed, {courseName} moves to <b>Enrolled</b> and you&apos;ll
            get an email.
          </p>
          <LinkButton href="/hub/courses" variant="secondary" className="h-[46px] font-semibold">
            Back to courses
          </LinkButton>
        </>
      )}
    </aside>
  );
}
