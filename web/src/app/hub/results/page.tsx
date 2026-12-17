import type { Metadata } from "next";
import { Card, Pill, buttonClass } from "@/components/ui";

export const metadata: Metadata = { title: "Results & reports" };

const current = [
  { name: "Assignment 1 — Refractive index report", weight: "20%", mark: "82 / 100", status: <Pill tone="ok">Published 8 Dec</Pill> },
  { name: "Assignment 2 — Identify 10 stones", weight: "20%", mark: null, status: <Pill tone="warn">Submitted · grading</Pill> },
  { name: "Practical exam", weight: "30%", mark: null, status: "Scheduled 25 Jan" },
  { name: "Final theory exam", weight: "30%", mark: null, status: "Scheduled 28 Jan" },
];

const progress = [
  { label: "Theory attendance", value: "6 / 6" },
  { label: "Practicals", value: "8 / 12" },
  { label: "Assignments submitted", value: "2 / 3" },
];

export default function ResultsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 font-serif text-[44px] font-normal leading-none">Results &amp; reports</h1>
          <p className="mt-1.5 mb-0 text-[15px] text-muted">Marks appear here as soon as your lecturer publishes them.</p>
        </div>
        <a href="#" className={buttonClass("dark")}>
          Download full report (PDF)
        </a>
      </div>

      <Card className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <h2 className="m-0 text-[19px] font-bold">Trading Gemmology</h2>
            <div className="mt-1 text-[13px] text-muted">Batch 38 · in progress · 1 of 4 results published</div>
          </div>
          <Pill tone="info" className="self-start">Current: 82%</Pill>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
          {progress.map((p) => (
            <div key={p.label} className="rounded-[14px] bg-subtle px-3.5 py-3">
              <div className="text-xs text-muted">{p.label}</div>
              <div className="text-lg font-bold">{p.value}</div>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[560px]">
            <thead>
              <tr>
                <th scope="col" className="w-[38%]">Assessment</th>
                <th scope="col" className="w-[14%]">Weight</th>
                <th scope="col" className="w-[18%]">Mark</th>
                <th scope="col" className="w-[30%]">Status</th>
              </tr>
            </thead>
            <tbody>
              {current.map((a) => (
                <tr key={a.name}>
                  <th scope="row" className="font-semibold">{a.name}</th>
                  <td>{a.weight}</td>
                  <td className={a.mark ? "font-bold" : "text-muted"}>{a.mark ?? "—"}</td>
                  <td className={typeof a.status === "string" ? "text-muted" : ""}>{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-[14px] bg-page px-4 py-3.5 text-sm leading-relaxed text-ink-2">
          <b>Lecturer&apos;s note on Assignment 1:</b> [Feedback from the lecturer]
        </div>
        <a href="#" className={buttonClass("secondary", "md", "h-[42px] self-start font-semibold")}>
          Download progress report (PDF)
        </a>
      </Card>

      <Card className="flex flex-col gap-3.5 p-6">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <h2 className="m-0 text-[19px] font-bold">Master Gem Cutting</h2>
            <div className="mt-1 text-[13px] text-muted">Finished August 2026 · attendance 6 / 6 days</div>
          </div>
          <Pill tone="ok" className="self-start">Final grade: [Grade]</Pill>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[480px]">
            <thead>
              <tr>
                <th scope="col" className="w-1/2">Assessment</th>
                <th scope="col" className="w-1/5">Weight</th>
                <th scope="col" className="w-[30%]">Mark</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="font-semibold">Cutting practical</th>
                <td>60%</td>
                <td className="font-bold">[mark]</td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Theory test</th>
                <td>40%</td>
                <td className="font-bold">[mark]</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href="#" className={buttonClass("gold", "md", "h-[42px]")}>
            Download certificate
          </a>
          <a href="#" className={buttonClass("secondary", "md", "h-[42px] font-semibold")}>
            Download final report (PDF)
          </a>
        </div>
      </Card>
    </>
  );
}
