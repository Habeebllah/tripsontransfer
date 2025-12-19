import languageData from "@/utils/languages.json";

export const getInitials = (name: string) => {
  if (!name) return "?";
  const words = name;
  const firstInitial = words[0]?.charAt(0).toUpperCase() || "";
  const secondInitial = words[1]?.charAt(0).toUpperCase() || "";

  return firstInitial + secondInitial;
};

export const getColor = (name: string) => {
  const colors = ["bg-white"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const generateRandomId = () => {
  return "id-" + Math.random().toString(36).substring(2, 11);
};

export function formatLabel(text: string): string {
  return text
    .split("_") // ["ride", "offer"]
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // ["Ride", "Offer"]
    .join(" "); // "Ride Offer"
}

export function extractYear(text: string): string | null {
  const match = text.match(/\((\d{4})\)/);
  return match ? match[1] : null;
}

type PriceRange = {
  min: number;
  max: number;
};

export const parsePriceRange = (range?: string): PriceRange | null => {
  if (!range) return null;

  const cleaned = range
    .replace(/[^\d.-]/g, "")
    .split("-")
    .map((v) => Number(v));

  if (cleaned.length !== 2 || cleaned.some(Number.isNaN)) {
    return null;
  }

  const [min, max] = cleaned;
  return min <= max ? { min, max } : null;
};

type PriceStatus = "too_low" | "recommended" | "too_high" | "invalid";

export const getPriceStatus = (
  value: string,
  range: PriceRange | null,
): PriceStatus => {
  if (!range) return "invalid";

  const num = Number(value);
  if (Number.isNaN(num)) return "invalid";

  if (num < range.min) return "too_low";
  if (num > range.max) return "too_high";

  return "recommended";
};

type LanguageCode = keyof typeof languageData;

export function getLanguageName(code: string): string {
  if (code in languageData) {
    return languageData[code as LanguageCode];
  }
  return code;
}

export function getFirstName(fullName?: string): string {
  if (!fullName) return "";

  return fullName.trim().split(/\s+/)[0];
}

export function stripHtml(html?: string) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").trim();
}
