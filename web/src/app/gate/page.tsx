import type { Metadata } from "next";
import { GateScanner } from "./gate-scanner";

export const metadata: Metadata = { title: "Gate scanner" };

/**
 * Standalone, phone-sized page used by gate staff. Online-only: every scan is
 * validated live against the server (docs/adr/0003). The camera is simulated
 * until the real scanner is built.
 */
export default function GatePage() {
  return (
    <div className="min-h-dvh bg-[#0F1024]">
      <GateScanner />
    </div>
  );
}
