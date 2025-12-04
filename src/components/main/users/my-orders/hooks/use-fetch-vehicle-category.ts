import { useBooking } from "@/context/booking-context";
import { useDistanceConversion } from "./use-distance-conversion";
import { usePriceCalculation } from "./use-price-calculation";

export function useFetchVehicleCategory() {
  const {
    setVehicleCategory,
    setVehicleCategoryId,
    setPrice,
    from,
    to,
    vehicleCategory,
    distance,
  } = useBooking();

  const { kilometers } = useDistanceConversion(distance);

  const estimatedPrice = usePriceCalculation(
    Number(vehicleCategory.max_estimated_price_per_km),
    kilometers,
  );

  const handleVehicleSelect = (category: VehicleCategory) => {
    setVehicleCategory(category);
    setVehicleCategoryId(category.id);
    setPrice(estimatedPrice!);
  };

  return {
    handleVehicleSelect,
    from,
    to,
    vehicleCategory,
  };
}
