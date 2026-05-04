import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isAuthPage = req.nextUrl.pathname.startsWith("/login") || req.nextUrl.pathname.startsWith("/register");
  const isDashboardPage = req.nextUrl.pathname.startsWith("/dashboard") || 
                          req.nextUrl.pathname.startsWith("/assessment") ||
                          req.nextUrl.pathname.startsWith("/mood") ||
                          req.nextUrl.pathname.startsWith("/journal") ||
                          req.nextUrl.pathname.startsWith("/analytics") ||
                          req.nextUrl.pathname.startsWith("/chat") ||
                          req.nextUrl.pathname.startsWith("/settings");

  if (isAuthPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  if (isDashboardPage && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "/assessment/:path*", "/mood/:path*", "/journal/:path*", "/analytics/:path*", "/chat/:path*", "/settings/:path*", "/login", "/register"],
};
