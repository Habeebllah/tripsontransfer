import { i18nRouter } from "next-i18n-router";
import i18nConfig from "./i18nConfig";
import { NextRequest, NextResponse } from "next/server";
import { updateSession, getUserSession } from "./services/sessions";

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const user = await getUserSession();

  if (!user && (path?.startsWith("/carrier") || path?.startsWith("/user"))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const response = i18nRouter(request, i18nConfig);
 
  if (user) {
    await updateSession(request);
  }
  return response;
}

export const config = {
  matcher: "/((?!api|static|.*\\..*|_next).*)",
};
