/**
 * Demo session: a signed cookie, no database. Works in the proxy and on the
 * server (Web Crypto only). Replace with real auth when the backend lands.
 */

export type Role = "admin" | "staff" | "student";

export interface Session {
  role: Role;
  /** Student ID or staff email. */
  sub: string;
  name: string;
  /** Expiry, seconds since epoch. */
  exp: number;
}

export const SESSION_COOKIE = "cags_session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

/** Where each role lands after signing in. */
export const HOME: Record<Role, string> = { admin: "/admin", staff: "/staff", student: "/hub" };

const DEV_SECRET = "dev-only-secret-change-me";

function secret(): string | null {
  const s = process.env.AUTH_SECRET;
  if (s) return s;
  // In production a missing secret disables sign-in instead of using a public default.
  return process.env.NODE_ENV === "production" ? null : DEV_SECRET;
}

export function authConfigured() {
  return secret() !== null;
}

const enc = new TextEncoder();

function b64url(bytes: Uint8Array) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s: string) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function hmacKey(key: string) {
  return crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function signSession(session: Omit<Session, "exp">): Promise<string> {
  const key = secret();
  if (!key) throw new Error("AUTH_SECRET is not set");
  const body: Session = { ...session, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE };
  const payload = b64url(enc.encode(JSON.stringify(body)));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(key), enc.encode(payload));
  return `${payload}.${b64url(new Uint8Array(sig))}`;
}

export async function verifySession(token: string | undefined): Promise<Session | null> {
  const key = secret();
  if (!token || !key) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(key), fromB64url(sig), enc.encode(payload));
    if (!ok) return null;
    const s = JSON.parse(new TextDecoder().decode(fromB64url(payload))) as Session;
    if (typeof s.exp !== "number" || s.exp < Date.now() / 1000) return null;
    if (s.role !== "admin" && s.role !== "staff" && s.role !== "student") return null;
    return s;
  } catch {
    return null;
  }
}

/** Which roles may open a path. `null` means the path is public. */
export function rolesFor(pathname: string): Role[] | null {
  const under = (p: string) => pathname === p || pathname.startsWith(p + "/");
  if (under("/staff/login")) return null;
  if (under("/hub")) return ["student"];
  if (under("/admin")) return ["admin"];
  if (under("/staff") || under("/gate")) return ["staff", "admin"];
  return null;
}
