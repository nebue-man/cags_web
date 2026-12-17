"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { authInput, authLabel } from "@/components/auth-shell";
import { Button } from "@/components/ui";
import { studentSignIn, type FormState } from "@/lib/auth/actions";

export function StudentLoginForm() {
  const next = useSearchParams().get("next") ?? "";
  const [state, action, pending] = useActionState<FormState, FormData>(studentSignIn, {});

  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      <label className={authLabel}>
        Student ID
        <input type="text" name="studentId" required placeholder="e.g. CAGS-0142" autoComplete="username" className={authInput} />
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
      {state.error && (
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
