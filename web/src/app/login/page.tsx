import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { Suspense } from "react";
import { StudentLoginForm } from "./student-login-form";

export const metadata: Metadata = { title: "Log in to CAGS Hub" };

export default function HubLoginPage() {
  return (
    <AuthShell
      badge="Hub"
      headline="Your learning,"
      accent="in one place."
      blurb="Profile, courses, class times, study materials, online class links, attendance and payments."
    >
      <div>
        <h2 className="m-0 font-serif text-[34px] font-normal leading-tight md:text-[46px]">Log in to CAGS Hub</h2>
        <p className="mt-2 mb-0 text-[15px] text-muted">Use the student ID and password we emailed you.</p>
      </div>
      <Suspense>
        <StudentLoginForm />
      </Suspense>
      <div className="rounded-2xl bg-card px-[18px] py-4 text-sm leading-relaxed text-ink-2">
        New to CAGS? <Link href="/register" className="font-bold">Submit the registration form</Link>. Your student ID and
        password arrive by email once the office approves it.
      </div>
    </AuthShell>
  );
}
