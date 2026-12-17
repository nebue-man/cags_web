import type { Metadata } from "next";
import { SubmitForApproval } from "./submit-for-approval";

export const metadata: Metadata = { title: "Submit for approval" };

export default function SubmitPage() {
  return (
    <>
      <div>
        <h1 className="m-0 font-serif text-[40px] font-normal leading-none">Submit for approval</h1>
        <div className="mt-1 text-sm text-muted">Prepare a change here. It goes live only after an admin approves it.</div>
      </div>
      <SubmitForApproval />
    </>
  );
}
