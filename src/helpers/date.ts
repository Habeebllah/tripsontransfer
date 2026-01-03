export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);

  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  return date.toLocaleDateString("en-US", options).replace(",", " ");
};

export const formatDateWithoutTime = (dateString: string): string => {
  const date = new Date(dateString);

  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  return date.toLocaleDateString("en-US", options).replace(",", " ");
};

export function formatTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  // Relative times
  if (seconds < 10) return "Just now";
  if (seconds < 60) return `${seconds} seconds ago`;
  if (minutes === 1) return "a minute ago";
  if (minutes < 60) return `${minutes} minutes ago`;
  if (hours === 1) return "an hour ago";
  if (hours < 24) return `${hours} hours ago`;
  if (days === 1) return "a day ago";
  if (days < 7) return `${days} days ago`;

  // --- Fallback → formatted date ---
  const datePart = date
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .replace(",", ""); // Example: "31 Oct 2025"

  // Format time
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutesStr = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours24 >= 12 ? "pm" : "am";

  const timePart = `${hours12}.${minutesStr} ${ampm}`;

  return `${datePart} ${timePart}`;
}

export function formattedShortDate(isoString: string): string {
  const date = new Date(isoString);

  const dayName = date.toLocaleDateString("en-US", {
    weekday: "short",
  });

  const day = date.getDate().toString().padStart(2, "0");

  const month = date.toLocaleDateString("en-US", {
    month: "short",
  });

  return `${dayName} ${day} ${month}`;
}

export function isoToSeconds(isoString: string): number {
  return Math.floor(new Date(isoString).getTime() / 1000);
}

export function convertEstimatedTimeLine(line: string): string {
  const match = line.match(/\((-?\d+)m\)/);

  if (!match) return line;

  const minutes = parseInt(match[1], 10);

  const sign = minutes < 0 ? "-" : "";
  const absMinutes = Math.abs(minutes);

  const hrs = Math.floor(absMinutes / 60);
  const mins = absMinutes % 60;

  const converted = hrs > 0 ? `${sign}${hrs}h ${mins}m` : `${sign}${mins}m`;

  return line.replace(/\(-?\d+m\)/, `(${converted})`);
}

export function formatMinutes(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return "0 mins";
  }

  if (totalMinutes < 60) {
    return `${totalMinutes} mins`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return minutes === 0 ? `${hours} hrs` : `${hours} hrs ${minutes} mins`;
}

export function formatChartDate(date: string) {
  return new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "short",
  }).format(new Date(date));
}

export function groupEarningsByDate(earnings: RideEarning[]) {
  const map = new Map<string, { tips: number; delivery: number }>();

  earnings.forEach((item) => {
    const dateKey = formatChartDate(item.completed_at);

    const prev = map.get(dateKey) ?? { tips: 0, delivery: 0 };

    map.set(dateKey, {
      tips: prev.tips + Number(item.tip_amount),
      delivery: prev.delivery + Number(item.total_earnings),
    });
  });

  return Array.from(map.entries()).map(([date, values]) => ({
    date,
    ...values,
  }));
}
