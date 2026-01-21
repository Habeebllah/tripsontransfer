import { CURRENCIES } from "@/mocks/constants";

export function getCurrencySymbol(code: CurrencyCode): string {
  return CURRENCIES[code]?.symbol ?? "";
}