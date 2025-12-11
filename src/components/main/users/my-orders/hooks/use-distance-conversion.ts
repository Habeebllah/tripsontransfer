import { useState, useEffect, useCallback } from "react";

interface ConvertedDistances {
  value: number | null;
  unit: string | null;
  kilometers: number | null;
  miles: number | null;
  feet: number | null;
}

export function useDistanceConversion(distanceString: string | undefined) {
  const [convertedDistances, setConvertedDistances] =
    useState<ConvertedDistances>({
      value: null,
      unit: null,
      kilometers: null,
      miles: null,
      feet: null,
    });

  const parseAndConvertDistance = useCallback((input: string) => {
    const cleaned = input.replace(/,/g, "").trim();

    const match = cleaned.match(/^([\d.]+)\s*(km|miles|ft)$/i);

    if (!match) {
      return {
        value: null,
        unit: null,
        kilometers: null,
        miles: null,
        feet: null,
      };
    }

    const value = parseFloat(match[1]);
    const unit = match[2].toLowerCase();

    const kmToMiles = 0.621371;
    const kmToFeet = 3280.84;

    let kilometers: number | null = null;
    let miles: number | null = null;
    let feet: number | null = null;

    if (unit === "km") {
      kilometers = value;
      miles = value * kmToMiles;
      feet = value * kmToFeet;
    } else if (unit === "miles") {
      miles = value;
      kilometers = value / kmToMiles;
      feet = kilometers * kmToFeet;
    } else if (unit === "ft") {
      feet = value;
      kilometers = value / kmToFeet;
      miles = kilometers * kmToMiles;
    }

    return { value, unit, kilometers, miles, feet };
  }, []);

  useEffect(() => {
    if (distanceString) {
      setConvertedDistances(parseAndConvertDistance(distanceString));
    } else {
      setConvertedDistances({
        value: null,
        unit: null,
        kilometers: null,
        miles: null,
        feet: null,
      });
    }
  }, [distanceString, parseAndConvertDistance]);

  return convertedDistances;
}

export function getDistanceUnit(distance: string): string | null {
  // Trim whitespace
  const trimmed = distance.trim();

  // Match any number followed by a unit
  const match = trimmed.match(/^[\d.]+\s*([a-zA-Z]+)$/);

  return match ? match[1].toLowerCase() : null;
}
