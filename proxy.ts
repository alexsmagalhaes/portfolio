import { intlayerProxy } from "next-intlayer/proxy";
import { type NextRequest, NextResponse } from "next/server";

import { getProfile } from "@/lib/profiles";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const queryRole = url.searchParams.get("role")?.toLowerCase();
  const cookieRole = request.cookies.get("role")?.value;

  // Session already has a role but the URL lost it: send back to the tailored page.
  if (!getProfile(queryRole) && getProfile(cookieRole)) {
    const redirectUrl = url.clone();
    redirectUrl.searchParams.set("role", cookieRole!);
    return NextResponse.redirect(redirectUrl);
  }

  const response = intlayerProxy(request);

  if (queryRole && getProfile(queryRole)) {
    // Session cookie (no maxAge): gone when the browser closes.
    response.cookies.set("role", queryRole, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  return response;
}

export const config = {
  matcher: "/((?!api|robots|sitemap|.*\\..*|_next).*)",
};
