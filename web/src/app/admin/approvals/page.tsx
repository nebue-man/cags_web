import type { Metadata } from "next";
import { approvalQueue } from "@/lib/sample-data/admin";
import { ApprovalQueue } from "./approval-queue";

export const metadata: Metadata = { title: "Approvals" };

export default function ApprovalsPage() {
  return <ApprovalQueue requests={approvalQueue} />;
}
