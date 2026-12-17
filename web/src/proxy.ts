import { NextResponse, type NextRequest } from "next/server";
import { HOME, SESSION_COOKIE, rolesFor, verifySession } from "@/lib/auth/session";

/** Keeps each panel to its own role (demo sign-in, see src/lib/auth). */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);

  // Signed-in people skip the log-in pages.
  if (session && (pathname === "/login" || pathname === "/staff/login")) {
    return NextResponse.redirect(new URL(HOME[session.role], request.url));
  }

  const roles = rolesFor(pathname);
  if (!roles) return NextResponse.next();

  if (!session) {
    const login = pathname.startsWith("/hub") ? "/login" : "/staff/login";
    const url = new URL(login, request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  if (!roles.includes(session.role)) {
    return NextResponse.redirect(new URL(HOME[session.role], request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/hub/:path*", "/admin/:path*", "/staff/:path*", "/gate/:path*", "/login"],
};
