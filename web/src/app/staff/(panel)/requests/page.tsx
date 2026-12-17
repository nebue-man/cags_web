import type { Metadata } from "next";
import { Card, Pill, type Tone } from "@/components/ui";

export const metadata: Metadata = { title: "My requests" };

const requests: Array<{ type: string; request: string; sent: string; status: string; tone: Tone }> = [
  { type: "Recording", request: "Online class — 15 Dec · remove after 7 days", sent: "10 min ago", status: "Waiting for approval", tone: "warn" },
  { type: "Practicals", request: "2 slots for Topic 10", sent: "25 min ago", status: "Waiting for approval", tone: "warn" },
  { type: "Marks", request: "Publish Assignment 1 marks · 61 students", sent: "1 h ago", status: "Waiting for approval", tone: "warn" },
  { type: "Assignment", request: "Open Assignment 2 — Identify 10 stones", sent: "10 Dec", status: "Approved · live", tone: "ok" },
  { type: "Delete", request: "Remove Lesson 1 slides (old version)", sent: "8 Dec", status: "Rejected · \u201ckeep both versions\u201d", tone: "bad" },
];

export default function MyRequestsPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[40px] font-normal leading-none">My requests</h1>
        <div className="mt-1 text-sm text-muted">Everything you&apos;ve sent to the admin, and what happened to it.</div>
      </div>
      <Card className="overflow-x-auto">
        <table className="data-table min-w-[720px]">
          <thead>
            <tr>
              <th scope="col" className="w-[16%]">Type</th>
              <th scope="col" className="w-2/5">Request</th>
              <th scope="col" className="w-[16%]">Sent</th>
              <th scope="col" className="w-[28%]">Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.request}>
                <td>{r.type}</td>
                <th scope="row" className="font-semibold">{r.request}</th>
                <td>{r.sent}</td>
                <td>
                  <Pill tone={r.tone}>{r.status}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
