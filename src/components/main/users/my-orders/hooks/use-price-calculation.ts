import { useMemo } from "react";

export function usePriceCalculation(
  pricePerKm: number | undefined,
  distanceInKm: number | null,
): number | null {
  const calculatedPrice = useMemo(() => {
    if (pricePerKm === undefined || distanceInKm === null || distanceInKm < 0) {
      return null;
    }
    return pricePerKm * distanceInKm;
  }, [pricePerKm, distanceInKm]);

  return calculatedPrice;
}
