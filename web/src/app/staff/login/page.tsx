import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth-shell";
import { StaffLoginSteps } from "./staff-login-steps";

export const metadata: Metadata = { title: "Staff and admin log in" };

export default function StaffLoginPage() {
  return (
    <AuthShell
      badge="Staff & admin"
      headline="Run the academy,"
      accent="safely."
      blurb="Admins get full control. Staff work in their own panel, and their changes wait for admin approval. Every action is logged."
    >
      <Suspense>
        <StaffLoginSteps />
      </Suspense>
      <div className="rounded-2xl bg-card px-[18px] py-3.5 text-[13px] leading-relaxed text-ink-2">
        Staff accounts are created by an admin. Locked out? Contact the academy admin.
      </div>
    </AuthShell>
  );
}
