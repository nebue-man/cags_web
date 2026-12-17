import "server-only";
import { timingSafeEqual } from "node:crypto";
import type { Role } from "./session";

/**
 * Fixed test accounts for the demo sign-in. Passwords come from environment
 * variables; the defaults are only for local development (see .env.example).
 */
interface DemoAccount {
  role: Role;
  /** Student ID for students, work email for admin and staff. */
  login: string;
  name: string;
  passwordEnv: string;
  devPassword: string;
}

const ACCOUNTS: DemoAccount[] = [
  { role: "admin", login: "admin@cagsnet.com", name: "Admin", passwordEnv: "DEMO_ADMIN_PASSWORD", devPassword: "admin-demo" },
  { role: "staff", login: "nimal@cagsnet.com", name: "Nimal · Lecturer", passwordEnv: "DEMO_STAFF_PASSWORD", devPassword: "staff-demo" },
  { role: "student", login: "CAGS-0142", name: "Kavindi Fernando", passwordEnv: "DEMO_STUDENT_PASSWORD", devPassword: "student-demo" },
];

function expected(envName: string, devValue: string): string | null {
  const v = process.env[envName];
  if (v) return v;
  return process.env.NODE_ENV === "production" ? null : devValue;
}

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Returns the account if login and password match, for one of the given roles. */
export function checkPassword(login: string, password: string, roles: Role[]) {
  const key = login.trim().toLowerCase();
  const account = ACCOUNTS.find((a) => roles.includes(a.role) && a.login.toLowerCase() === key);
  if (!account) return null;
  const want = expected(account.passwordEnv, account.devPassword);
  if (!want || !same(password, want)) return null;
  return { role: account.role, sub: account.login, name: account.name };
}

/** The demo 2-step code for staff and admin. */
export function checkCode(code: string) {
  const want = expected("DEMO_2FA_CODE", "123456");
  return want !== null && same(code.replace(/\s/g, ""), want);
}
