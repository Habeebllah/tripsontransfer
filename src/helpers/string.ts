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

export type PriceStatus =
  | "too_high"
  | "excellent"
  | "good"
  | "fair"
  | "too_low"
  | "invalid";

export function getPriceStatus(
  price: string,
  range?: { min: number; max: number },
): PriceStatus {
  if (!price || !range) return "invalid";

  const numericPrice = Number(price);
  if (isNaN(numericPrice)) return "invalid";

  const { min, max } = range;
  const mid = (min + max) / 2;
  console.log("🚀 ~ getPriceStatus ~ mid:", mid)

  if (numericPrice > max) return "too_high";
  if (numericPrice < min) return "too_low";

  // Map ranges to statuses
  const diff = numericPrice - min;
  const rangeSpan = max - min;

  const percentage = diff / rangeSpan;

  if (percentage >= 0.8) return "excellent"; // close to max
  if (percentage >= 0.6) return "good";
  if (percentage >= 0.4) return "fair";
  return "too_low"; // still within range but closer to min
}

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
