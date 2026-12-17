"use client";

import { useState } from "react";
import { Button, Pill } from "@/components/ui";
import type { ApprovalRequest } from "@/lib/domain/types";

type Decision = "approved" | "rejected";

export function ApprovalQueue({ requests }: { requests: ApprovalRequest[] }) {
  const [decisions, setDecisions] = useState<Record<number, Decision>>({});
  const decide = (id: number, d: Decision) => setDecisions((prev) => ({ ...prev, [id]: d }));
  const waiting = requests.length - Object.keys(decisions).length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Approvals</h1>
          <div className="mt-1 text-sm text-muted">
            Staff changes wait here. Nothing goes live, changes or is deleted until you approve it.
          </div>
        </div>
        <span className="rounded-full bg-navy px-3.5 py-2 text-[13px] font-bold text-white">{waiting} waiting</span>
      </div>

      <section className="rounded-card bg-card py-1.5">
        {requests.map((r) => {
          const d = decisions[r.id];
          return (
            <div key={r.id} className="flex flex-wrap items-center gap-4 border-b border-line-soft px-[22px] py-4 last:border-b-0">
              <Pill tone={r.type === "Delete" ? "bad" : "info"} size="lg" className="min-w-[84px] text-center">
                {r.type}
              </Pill>
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-[3px]">
                <span className="text-[15px] font-bold">{r.title}</span>
                <span className="text-[13px] text-muted">{r.detail}</span>
                <span className="text-xs text-muted">
                  Requested by <b className="text-navy">{r.by}</b> · {r.when}
                </span>
              </div>
              {!d ? (
                <span className="flex gap-2">
                  <Button variant="danger" size="sm" className="font-semibold" onClick={() => decide(r.id, "rejected")}>
                    Reject
                  </Button>
                  <Button size="sm" className="px-[18px]" onClick={() => decide(r.id, "approved")}>
                    Approve
                  </Button>
                </span>
              ) : (
                <span
                  className={`rounded-full px-3.5 py-2 text-[13px] font-bold ${d === "approved" ? "bg-ok-bg text-ok" : "bg-page text-ink-2"}`}
                >
                  {d === "approved" ? "Approved · live now" : "Rejected · staff notified"}
                </span>
              )}
            </div>
          );
        })}
      </section>

      <div className="text-[13px] text-muted">
        Every approval and rejection is saved in the activity log with your name and the time. The staff member is
        notified either way.
      </div>
    </>
  );
}
