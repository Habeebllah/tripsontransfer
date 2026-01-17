import { LOWERCASE_COUNTRY_MAP } from "@/utils/country-data";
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

export type RateHelpBands = {
  tooLowMax: number;
  excellentMax: number;
  goodMax: number;
  highMax: number;
};

export const rateHelpBands: RateHelpBands = {
  tooLowMax: 0.09,
  excellentMax: 0.21,
  goodMax: 0.29,
  highMax: 0.34,
};

export function getPriceStatus(
  price: string,
  range?: { min: number; max: number },
): PriceStatus {
  if (!price || !range) return "invalid";

  const numericPrice = Number(price);
  if (isNaN(numericPrice)) return "invalid";

  const { min, max } = range;

  // Defensive: ensure valid range
  if (max <= min) return "invalid";

  // Calculate dynamic band cutoffs based on recommended range
  const span = max - min;

  const excellentMax = min + span * 0.48;
  const goodMax = min + span * 0.8;
  const highMax = max;

  if (numericPrice < min) return "too_low";
  if (numericPrice < excellentMax) return "excellent";
  if (numericPrice < goodMax) return "good";
  if (numericPrice < highMax) return "fair";
  return "too_high";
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

export function multiplyEstimatedTimeByTwo(time: string): string {
  const match = time.match(/(?:(\d+)\s*hours?)?\s*(?:(\d+)\s*mins?)?/);

  if (!match) return time;

  const hours = match[1] ? parseInt(match[1], 10) : 0;
  const mins = match[2] ? parseInt(match[2], 10) : 0;

  const totalMinutes = (hours * 60 + mins) * 2;

  const newHours = Math.floor(totalMinutes / 60);
  const newMins = totalMinutes % 60;

  return `${newHours} hours ${newMins} mins`;
}

export function multiplyDistanceByTwo(
  distance: string | number,
  unit: string,
): string {
  const value = typeof distance === "number" ? distance : parseFloat(distance);

  if (isNaN(value)) return `${distance} ${unit}`;

  return `${(value * 2).toFixed(2)} ${unit}`;
}

export function multiplyDistanceValueByTwo(distance: string): string {
  const numeric = parseFloat(distance.replace(/,/g, ""));
  if (isNaN(numeric)) return distance;
  return (numeric * 2).toFixed(2);
}

export function matchesCountryFromText(
  text: string,
  countryCode: string,
  countryName: string,
) {
  const nameRegex = new RegExp(`\\b${countryName}\\b`, "i");
  const codeRegex = new RegExp(`\\b${countryCode}\\b`, "i");
  return nameRegex.test(text) || codeRegex.test(text);
}

export function dedupeById<T extends { id: number }>(items: T[]): T[] {
  const map = new Map<number, T>();
  for (const item of items) {
    map.set(item.id, item);
  }
  return Array.from(map.values());
}

export function resolveCountryFromAddress(
  address: string,
  vehicleCategories: { country: string; country_display: string }[],
  userCountry?: string,
): string | null {
  if (!address && !userCountry) return null;

  // Normalize address
  const tokens = address?.split(",").map((t) => t.trim().toLowerCase()) ?? [];

  // Try each token from last to first
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];

    // Check if token matches a country code directly
    const byCode = vehicleCategories.find(
      (c) => c.country.toLowerCase() === token,
    );
    if (byCode) return byCode.country;

    // Check if token matches a country display name
    const mappedCode = LOWERCASE_COUNTRY_MAP[token];
    if (mappedCode) {
      const matchedCategory = vehicleCategories.find(
        (c) => c.country === mappedCode,
      );
      if (matchedCategory) return matchedCategory.country;
    }
  }

  // Fallback to user country
  if (userCountry) {
    const match = vehicleCategories.find((c) => c.country === userCountry);
    if (match) return match.country;
  }

  // Fallback to first available
  return vehicleCategories[0]?.country ?? null;
}
