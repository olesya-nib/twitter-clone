import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifyToken } from "@/lib/jwt";

export function proxy(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  // Not just "is there a cookie?" but "is it a valid, unexpired token?"
  if (!token || !verifyToken(token)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Only run for these paths. /login must NOT be in here (redirect loop!)
export const config = {
  matcher: ["/profile/:path*"],
};
