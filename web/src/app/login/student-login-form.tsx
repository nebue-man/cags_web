"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { authInput, authLabel } from "@/components/auth-shell";
import { Button } from "@/components/ui";
import { studentSignIn, type FormState } from "@/lib/auth/actions";

export function StudentLoginForm() {
  const next = useSearchParams().get("next") ?? "";
  const [state, action, pending] = useActionState<FormState, FormData>(studentSignIn, {});
  // Staff who land here type their work email: point them to the staff log in.
  const [isEmail, setIsEmail] = useState(false);

  return (
    <form
      action={(form) => {
        const isMail = String(form.get("studentId") ?? "").includes("@");
        setIsEmail(isMail);
        if (!isMail) return action(form);
      }}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="next" value={next} />
      <label className={authLabel}>
        Student ID
        <input type="text" name="studentId" required placeholder="e.g. CAGS-0142" autoComplete="username"
          autoCapitalize="characters"
          spellCheck={false}
          onChange={() => isEmail && setIsEmail(false)}
          className={authInput}
        />
      </label>
      <label className={authLabel}>
        <span className="flex justify-between">
          Password{" "}
          <a href="#" className="text-[13px] font-semibold">
            Forgot password?
          </a>
        </span>
        <input type="password" name="password" required placeholder="••••••••" autoComplete="current-password" className={authInput} />
      </label>
      {isEmail && (
        <p role="alert" className="m-0 rounded-xl bg-info-bg px-3.5 py-2.5 text-sm text-info">
          Students log in with their student ID, such as CAGS-0142. Staff and admins use the{" "}
          <Link href="/staff/login" className="font-bold underline">
            staff log in
          </Link>{" "}
          page.
        </p>
      )}
      {!isEmail && state.error && (
        <p role="alert" className="m-0 rounded-xl bg-bad-bg px-3.5 py-2.5 text-sm text-bad">
          {state.error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending} className="h-[52px] text-base">
        {pending ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
