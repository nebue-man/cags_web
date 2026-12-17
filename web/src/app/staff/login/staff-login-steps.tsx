"use client";

import Link from "next/link";
import { useState } from "react";
import { authInput, authLabel } from "@/components/auth-shell";
import { Button, buttonClass } from "@/components/ui";

export function StaffLoginSteps() {
  const [step, setStep] = useState<1 | 2>(1);

  if (step === 1) {
    return (
      <>
        <div>
          <h2 className="m-0 font-serif text-[44px] font-normal leading-tight">Staff &amp; admin log in</h2>
          <p className="mt-2 mb-0 text-[15px] text-muted">Students log in through CAGS Hub instead.</p>
        </div>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setStep(2);
          }}
        >
          <label className={authLabel}>
            Work email
            <input type="email" name="email" placeholder="name@cagsnet.com" autoComplete="username" className={authInput} />
          </label>
          <label className={authLabel}>
            Password
            <input type="password" name="password" placeholder="••••••••" autoComplete="current-password" className={authInput} />
          </label>
          <Button type="submit" size="lg" className="h-[52px] text-base">
            Continue
          </Button>
        </form>
      </>
    );
  }

  return (
    <>
      <div>
        <h2 className="m-0 font-serif text-[44px] font-normal leading-tight">2-step verification</h2>
        <p className="mt-2 mb-0 text-[15px] text-muted">Enter the 6-digit code from your authenticator app or SMS.</p>
      </div>
      <label className={authLabel}>
        Verification code
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="123 456"
          className={`${authInput} h-14 text-[22px] font-semibold tracking-[0.3em]`}
        />
      </label>
      <div className="flex flex-col gap-2.5">
        <Link href="/admin" className={buttonClass("primary", "lg", "h-[52px] text-base")}>
          Verify · continue as admin
        </Link>
        <Link href="/staff" className={buttonClass("secondary", "lg", "h-[52px] text-[15px] font-semibold")}>
          Verify · continue as staff
        </Link>
      </div>
      <div className="text-xs text-muted">
        In the real system the role comes from the account; these two buttons just preview both panels.
      </div>
    </>
  );
}
