import { NextRequest, NextResponse } from "next/server";
import { updateSession, getUserSession } from "./services/sessions";

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const user = await getUserSession();

  if (!user && (path?.startsWith("/carrier") || path?.startsWith("/user"))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 2. Prepare the standard response
  const response = NextResponse.next();

  // 3. Session Refresh: Update session if the user is logged in
  if (user) {
    await updateSession(request);
  }

  return response;
}

export const config = {
  matcher: "/((?!api|static|.*\\..*|_next).*)",
};
