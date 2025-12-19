"use server";

import { setCurrencyCookie } from "@/lib/currency-cookie";

export async function persistCurrency(code: CurrencyCode) {
  await setCurrencyCookie(code);
}
