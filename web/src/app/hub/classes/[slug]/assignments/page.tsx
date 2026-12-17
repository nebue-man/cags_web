import type { Metadata } from "next";
import { Pill } from "@/components/ui";
import { AssignmentSubmission } from "./assignment-submission";

export const metadata: Metadata = { title: "Assignments" };

export default function AssignmentsPage() {
  return (
    <>
      <AssignmentSubmission />
      <article className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-card p-6">
        <div>
          <h2 className="m-0 text-[17px] font-bold">Assignment 1 — Refractive index report</h2>
          <div className="mt-1 text-[13px] text-muted">Closed 5 Dec · submitted 3 Dec · report1-kavindi.pdf</div>
        </div>
        <Pill tone="info" size="lg">Graded · [mark]</Pill>
      </article>
      <article className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-card p-6 opacity-80">
        <div>
          <h2 className="m-0 text-[17px] font-bold">Assignment 3 — Market pricing case</h2>
          <div className="mt-1 text-[13px] text-muted">Opens Mon 21 Dec · due 28 Dec</div>
        </div>
        <Pill tone="neutral" size="lg">Not open yet</Pill>
      </article>
    </>
  );
}
