"use client";

import { useState } from "react";
import { Button, Pill } from "@/components/ui";

/** The open assignment, with the stat tiles that depend on whether it has been submitted. */
export function AssignmentSubmission() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3.5">
        <Tile label="Open now" value={submitted ? 0 : 1} className="text-primary" />
        <Tile label="Submitted" value={submitted ? 2 : 1} className="text-ok" />
        <Tile label="Graded" value={1} />
      </div>

      <article className="flex flex-col gap-3.5 rounded-card bg-card p-6">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <h2 className="m-0 text-[19px] font-bold">Assignment 2 — Identify 10 stones</h2>
            <div className="mt-1 text-[13px] text-muted">
              Opened 10 Dec · <b className="text-warn-strong">Due Fri 18 Dec, 11:59 PM · 5 days left</b>
            </div>
          </div>
          <Pill tone={submitted ? "ok" : "warn"} size="lg" className="self-start">
            {submitted ? "Submitted" : "Open"}
          </Pill>
        </div>
        <p className="m-0 text-sm leading-relaxed text-ink-2">
          [Instructions from the lecturer]. Upload one PDF or Word file, up to 20 MB.
        </p>
        <a href="#" className="self-start text-sm font-semibold">
          Download brief (PDF)
        </a>

        {!submitted ? (
          <div className="flex flex-col items-center gap-2.5 rounded-2xl border-[1.5px] border-dashed border-radio p-6 text-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1523A2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5" />
              <path d="M4 16v4h16v-4" />
            </svg>
            <div className="text-sm text-ink-2">Drag your file here, or</div>
            <Button className="h-[46px] px-[22px]" onClick={() => setSubmitted(true)}>
              Choose file &amp; submit
            </Button>
            <div className="text-xs text-muted">PDF or DOCX · max 20 MB</div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ok-bg px-[18px] py-4">
            <div className="text-sm text-ok">
              <b>Submitted</b> · assignment2-kavindi.pdf · 1.8 MB · today 4:52 PM
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="h-10 cursor-pointer rounded-full border border-[#9FD3B8] bg-card px-4 text-[13px] font-semibold text-ok"
            >
              Replace file
            </button>
          </div>
        )}
      </article>
    </>
  );
}

function Tile({ label, value, className = "" }: { label: string; value: number; className?: string }) {
  return (
    <div className="rounded-panel bg-card px-[18px] py-4">
      <div className="text-[13px] text-muted">{label}</div>
      <div className={`text-[26px] font-bold ${className}`}>{value}</div>
    </div>
  );
}
