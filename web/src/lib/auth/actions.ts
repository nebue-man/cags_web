"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkCode, checkPassword } from "./accounts";
import { HOME, SESSION_COOKIE, SESSION_MAX_AGE, authConfigured, signSession, type Role } from "./session";

export interface FormState {
  error?: string;
  /** Staff log in: the password was right, ask for the code next. */
  needsCode?: boolean;
}

const NOT_CONFIGURED = "Sign-in isn't set up on this server yet (AUTH_SECRET is missing).";

async function startSession(user: { role: Role; sub: string; name: string }) {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, await signSession(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

/** Only follow `next` if it is a path inside the area this role may open. */
function safeNext(next: FormDataEntryValue | null, role: Role) {
  const home = HOME[role];
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//")) return home;
  const allowed = role === "admin" ? ["/admin", "/staff", "/gate"] : role === "staff" ? ["/staff", "/gate"] : ["/hub"];
  return allowed.some((p) => next === p || next.startsWith(p + "/")) ? next : home;
}

export async function studentSignIn(_prev: FormState, form: FormData): Promise<FormState> {
  if (!authConfigured()) return { error: NOT_CONFIGURED };
  const user = checkPassword(String(form.get("studentId") ?? ""), String(form.get("password") ?? ""), ["student"]);
  if (!user) return { error: "That student ID and password don't match." };
  await startSession(user);
  redirect(safeNext(form.get("next"), user.role));
}

export async function staffSignIn(_prev: FormState, form: FormData): Promise<FormState> {
  if (!authConfigured()) return { error: NOT_CONFIGURED };
  const user = checkPassword(String(form.get("email") ?? ""), String(form.get("password") ?? ""), ["admin", "staff"]);
  if (!user) return { error: "That email and password don't match." };
  const code = form.get("code");
  if (code === null) return { needsCode: true };
  if (!checkCode(String(code))) return { needsCode: true, error: "That code isn't right. Try again." };
  await startSession(user);
  redirect(safeNext(form.get("next"), user.role));
}

export async function signOut(form: FormData) {
  (await cookies()).delete(SESSION_COOKIE);
  const to = form.get("to");
  redirect(to === "/staff/login" ? "/staff/login" : "/login");
}
