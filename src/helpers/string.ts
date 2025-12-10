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