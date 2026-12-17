"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useRef } from "react";
import { authInput, authLabel } from "@/components/auth-shell";
import { Button } from "@/components/ui";
import { staffSignIn, type FormState } from "@/lib/auth/actions";

/**
 * Two steps in one form: email and password first, then the 6-digit code.
 * The role (admin or staff) comes from the account.
 */
export function StaffLoginSteps() {
  const next = useSearchParams().get("next") ?? "";
  const [state, action, pending] = useActionState<FormState, FormData>(staffSignIn, {});
  const step2 = state.needsCode === true;
  // Keep what was typed in step 1: the form resets after each action.
  const creds = useRef({ email: "", password: "" });

  return (
    <form
      action={(form) => {
        if (!step2) {
          creds.current = { email: String(form.get("email") ?? ""), password: String(form.get("password") ?? "") };
        } else {
          form.set("email", creds.current.email);
          form.set("password", creds.current.password);
        }
        return action(form);
      }}
      className="flex flex-col gap-[22px]"
    >
      <input type="hidden" name="next" value={next} />
      {!step2 ? (
        <>
          <div>
            <h2 className="m-0 font-serif text-[44px] font-normal leading-tight">Staff &amp; admin log in</h2>
            <p className="mt-2 mb-0 text-[15px] text-muted">Students log in through CAGS Hub instead.</p>
          </div>
          <div className="flex flex-col gap-4">
            <label className={authLabel}>
              Work email
              <input type="email" name="email" required placeholder="name@cagsnet.com" autoComplete="username" className={authInput} />
            </label>
            <label className={authLabel}>
              Password
              <input type="password" name="password" required placeholder="••••••••" autoComplete="current-password" className={authInput} />
            </label>
          </div>
        </>
      ) : (
        <>
          <div>
            <h2 className="m-0 font-serif text-[44px] font-normal leading-tight">2-step verification</h2>
            <p className="mt-2 mb-0 text-[15px] text-muted">Enter the 6-digit code from your authenticator app or SMS.</p>
          </div>
          <label className={authLabel}>
            Verification code
            <input
              type="text"
              name="code"
              required
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123 456"
              autoFocus
              className={`${authInput} h-14 text-[22px] font-semibold tracking-[0.3em]`}
            />
          </label>
        </>
      )}
      {state.error && (
        <p role="alert" className="m-0 rounded-xl bg-bad-bg px-3.5 py-2.5 text-sm text-bad">
          {state.error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending} className="h-[52px] text-base">
        {pending ? "Checking…" : step2 ? "Verify and continue" : "Continue"}
      </Button>
    </form>
  );
}
