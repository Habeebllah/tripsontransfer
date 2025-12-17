import { CURRENCIES } from "@/mocks/constants";

export function convertToSubcurrency(amount: number, factor = 100) {
  return Math.round(amount * factor);
}

export function getCurrencySymbol(code: CurrencyCode): string {
  return CURRENCIES[code]?.symbol ?? "";
}