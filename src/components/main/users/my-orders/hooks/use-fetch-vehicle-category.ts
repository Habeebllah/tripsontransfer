import { useBooking } from "@/context/booking-context";

export function useFetchVehicleCategory() {
  const {
    setVehicleCategory,
    setVehicleCategoryId,
    setPrice,
    from,
    to,
    vehicleCategory,
  } = useBooking();

  const handleVehicleSelect = (category: VehicleCategory) => {
    setVehicleCategory(category);
    setVehicleCategoryId(category.id);
    setPrice(Number(category.max_estimated_price_per_km));
  };

  return {
    handleVehicleSelect,
    from,
    to,
    vehicleCategory,
  };
}
