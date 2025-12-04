"use client"
import { useDistanceConversion } from "./hooks/use-distance-conversion";

export default function DistanceFormatUI({ distance }: { distance: string }) {
  const { kilometers, miles, feet, unit, value } =
    useDistanceConversion(distance);

  return (
    <span>
      {unit === "ft" && value !== null
        ? `${feet} ft`
        : kilometers !== null
          ? `${kilometers.toFixed(2)} km`
          : "N/A"}
      {miles !== null && unit !== "ft" ? ` (${miles.toFixed(2)} miles)` : ""}
    </span>
  );
}
