"use server";

import { cookies } from "next/headers";
import { CURRENCY_COOKIE_KEY } from "./currency";

export async function setCurrencyCookie(code: CurrencyCode) {
  const cookieStore = await cookies();

  cookieStore.set(CURRENCY_COOKIE_KEY, code, {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function getCurrencyFromCookie(): Promise<CurrencyCode | null> {
  const cookieStore = await cookies();
  return (cookieStore.get(CURRENCY_COOKIE_KEY)?.value as CurrencyCode) ?? null;
}
