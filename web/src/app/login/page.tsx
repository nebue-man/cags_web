import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell, authInput, authLabel } from "@/components/auth-shell";
import { buttonClass } from "@/components/ui";

export const metadata: Metadata = { title: "Log in to CAGS Hub" };

/** Sample only: "Log in" goes straight to the Hub until auth is built. */
export default function HubLoginPage() {
  return (
    <AuthShell
      badge="Hub"
      headline="Your learning,"
      accent="in one place."
      blurb="Profile, courses, class times, study materials, online class links, attendance and payments."
    >
      <div>
        <h2 className="m-0 font-serif text-[46px] font-normal leading-tight">Log in to CAGS Hub</h2>
        <p className="mt-2 mb-0 text-[15px] text-muted">Use the student ID and password we emailed you.</p>
      </div>
      <form className="flex flex-col gap-4">
        <label className={authLabel}>
          Student ID
          <input type="text" name="studentId" placeholder="e.g. CAGS-0142" autoComplete="username" className={authInput} />
        </label>
        <label className={authLabel}>
          <span className="flex justify-between">
            Password{" "}
            <a href="#" className="text-[13px] font-semibold">
              Forgot password?
            </a>
          </span>
          <input type="password" name="password" placeholder="••••••••" autoComplete="current-password" className={authInput} />
        </label>
        <Link href="/hub" className={buttonClass("primary", "lg", "h-[52px] text-base")}>
          Log in
        </Link>
      </form>
      <div className="rounded-2xl bg-card px-[18px] py-4 text-sm leading-relaxed text-ink-2">
        New to CAGS? <Link href="/register" className="font-bold">Submit the registration form</Link>. Your student ID and
        password arrive by email once the office approves it.
      </div>
    </AuthShell>
  );
}
