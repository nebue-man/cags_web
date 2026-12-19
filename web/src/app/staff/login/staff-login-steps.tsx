"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useRef, useState } from "react";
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
  // A student who lands here types their CAGS ID: point them to CAGS Hub.
  const [isStudentId, setIsStudentId] = useState(false);

  return (
    <form
      action={(form) => {
        if (!step2) {
          if (STUDENT_ID.test(String(form.get("email") ?? ""))) {
            setIsStudentId(true);
            return;
          }
          setIsStudentId(false);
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
            <h2 className="m-0 font-serif text-[34px] font-normal leading-tight md:text-[44px]">Staff &amp; admin log in</h2>
            <p className="mt-2 mb-0 text-[15px] text-muted">
              Students log in through{" "}
              <Link href="/login" className="font-bold">
                CAGS Hub
              </Link>{" "}
              instead.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <label className={authLabel}>
              Work email
              <input
                type="text"
                inputMode="email"
                name="email"
                required
                placeholder="name@cagsnet.com"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                onChange={() => isStudentId && setIsStudentId(false)}
                className={authInput}
              />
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
            <h2 className="m-0 font-serif text-[34px] font-normal leading-tight md:text-[44px]">2-step verification</h2>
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
      {isStudentId && (
        <p role="alert" className="m-0 rounded-xl bg-info-bg px-3.5 py-2.5 text-sm text-info">
          That looks like a student ID. Students log in on the{" "}
          <Link href="/login" className="font-bold underline">
            CAGS Hub log in
          </Link>{" "}
          page.
        </p>
      )}
      {!isStudentId && state.error && (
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

/** A CAGS student ID such as CAGS-0142 (also cags0142, or just the digits). */
const STUDENT_ID = /^\s*(cags[\s-]?)?\d{1,6}\s*$/i;
