import { useBooking } from "@/context/booking-context";
import { showToast } from "@/lib/toast";
import { getAllVehicleCategoriesApi } from "@/services/apis/ride.api";
import { useEffect, useState } from "react";

export function useFetchVehicleCategory() {
  const {
    setVehicleCategory,
    setVehicleCategoryId,
    setPrice,
    from,
    to,
    vehicleCategory,
  } = useBooking();
  const [vehicleCategories, setVehicleCategories] = useState<VehicleCategory[]>(
    [],
  );
  const [loadingVehicleCategories, setLoadingVehicleCategories] =
    useState(true);
  const [errorVehicleCategories, setErrorVehicleCategories] = useState<
    string | null
  >(null);

  // useEffect(() => {
  //   const fetchVehicleCategories = async () => {
  //     try {
  //       setLoadingVehicleCategories(true);
  //       const response = await getAllVehicleCategoriesApi();
  //       if (response.ok) {
  //         setVehicleCategories(response.body.results);
  //       } else {
  //         setErrorVehicleCategories(
  //           response.body?.message || "Failed to fetch vehicle categories",
  //         );
  //         showToast(
  //           response.body?.message || "Failed to fetch vehicle categories",
  //           "error",
  //         );
  //       }
  //     } catch (error) {
  //       setErrorVehicleCategories("An unexpected error occurred");
  //       showToast("An unexpected error occurred", "error");
  //       console.error("Error fetching vehicle categories:", error);
  //     } finally {
  //       setLoadingVehicleCategories(false);
  //     }
  //   };
  //   fetchVehicleCategories();
  // }, []);

  const handleVehicleSelect = (category: VehicleCategory) => {
    setVehicleCategory(category);
    setVehicleCategoryId(category.id);
    setPrice(Number(category.max_estimated_price_per_km));
  };

  return {
    vehicleCategories,
    loadingVehicleCategories,
    errorVehicleCategories,
    handleVehicleSelect,
    from,
    to,
    vehicleCategory
  };
}
