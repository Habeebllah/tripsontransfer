"use client";
import { useDistanceConversion } from "./hooks/use-distance-conversion";

export default function DistanceFormatUI({
  distance,
  multiplyByTwo = false,
}: {
  distance: string;
  multiplyByTwo?: boolean;
}) {
  const { kilometers, miles, feet, unit, value } =
    useDistanceConversion(distance);

  const factor = multiplyByTwo ? 2 : 1;

  const displayKilometers = kilometers !== null ? kilometers * factor : null;

  const displayMiles = miles !== null ? miles * factor : null;

  const displayFeet = feet !== null ? feet * factor : null;

  const displayValue = value !== null ? value * factor : null;

  return (
    <span>
      {unit === "ft" && displayValue !== null
        ? `${displayFeet} ft`
        : displayKilometers !== null
          ? `${displayKilometers.toFixed(2)} km`
          : "N/A"}
      {displayMiles !== null && unit !== "ft"
        ? ` (${displayMiles.toFixed(2)} miles)`
        : ""}
    </span>
  );
}
