import { useEffect, useState } from "react";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RideSchema, RideSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useAuthentication } from "@/context/authenticaion-context";
import { getAllVehicleCategoriesApi } from "@/services/apis/ride.api";

export default function useRide() {
  const { openAuthModal, isAuthenticated } = useAuthentication();
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<RideSchemaType>({
      resolver: zodResolver(RideSchema),
      defaultValues: {
        from: "",
        to: "",
        pickup: undefined,
        time: "",
        return: [],
        adult: 1,
        kids: undefined,
        luggage: 1,
      },
    });

  const {
    from,
    setFrom,
    to,
    setTo,
    vehicleCategory,
    setVehicleCategory,
    setPrice,
    adults,
    setAdults,
    kids,
    luggage,
    setLuggage,
    pickupDate,
    setPickupDate,
    pickupTime,
    setPickupTime,
    setVehicleCategoryId,
  } = useBooking();

  const [vehicleCategories, setVehicleCategories] = useState<VehicleCategory[]>([]);
  const [loadingVehicleCategories, setLoadingVehicleCategories] =
    useState(true);
  const [errorVehicleCategories, setErrorVehicleCategories] = useState<
    string | null
  >(null);

  useEffect(() => {
    const fetchVehicleCategories = async () => {
      try {
        setLoadingVehicleCategories(true);
        const response = await getAllVehicleCategoriesApi();
        if (response.ok) {
          setVehicleCategories(response.body.results);
        } else {
          setErrorVehicleCategories(
            response.body?.message || "Failed to fetch vehicle categories",
          );
          showToast(
            response.body?.message || "Failed to fetch vehicle categories",
            "error",
          );
        }
      } catch (error) {
        setErrorVehicleCategories("An unexpected error occurred");
        showToast("An unexpected error occurred", "error");
        console.error("Error fetching vehicle categories:", error);
      } finally {
        setLoadingVehicleCategories(false);
      }
    };
    fetchVehicleCategories();
  }, []);

  useEffect(() => {
    setValue("from", from);
    setValue("to", to);
    setValue("adult", adults);
    setValue("luggage", luggage);
    if (pickupDate) setValue("pickup", new Date(pickupDate));
    setValue("time", pickupTime);
    setValue("kids", kids.infant + kids.convertible + kids.booster);
  }, [from, to, adults, luggage, pickupDate, pickupTime, kids, setValue]);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "from") setFrom(value.from || "");
      if (name === "to") setTo(value.to || "");
      if (name === "adult") setAdults(value.adult || 1);
      if (name === "luggage") setLuggage(value.luggage || 0);
      if (name === "pickup") setPickupDate(value.pickup?.toISOString() || "");
      if (name === "time") setPickupTime(value.time || "");
    });
    return () => subscription.unsubscribe();
  }, [
    watch,
    setFrom,
    setTo,
    setAdults,
    setLuggage,
    setPickupDate,
    setPickupTime,
  ]);

  const handleVehicleSelect = (category: VehicleCategory) => {
    setVehicleCategory(category);
    setVehicleCategoryId(category.id);
    setPrice(Number(category.min_estimated_price_per_km)); // Ensure price is a number
  };

  const handleAdultChange = (change: number) => {
    const newAdults = Math.max(1, adults + change);
    setAdults(newAdults);
    setValue("adult", newAdults);
  };

  const handleLuggageChange = (change: number) => {
    const newLuggage = Math.max(0, luggage + change);
    setLuggage(newLuggage);
    setValue("luggage", newLuggage); 
  };

  const totalKidsSeats = kids.infant + kids.convertible + kids.booster;

  useEffect(() => {
    setValue("kids", totalKidsSeats);
  }, [totalKidsSeats, setValue]);

  const { push } = useRouter();

  const onSubmit = async (data: RideSchemaType) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }

    try {
      setFrom(data.from);
      setTo(data.to);
      setAdults(data.adult);
      setLuggage(data.luggage);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);

      push("/my-booking?tab=ride");
    } catch (error: unknown) {
      let errorMessage = "Something went wrong";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      showToast(errorMessage, "error");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
    setValue,
    watch,
    vehicleCategories,
    handleVehicleSelect,
    handleAdultChange,
    handleLuggageChange,
    totalKidsSeats,
    vehicleCategory,
    adults,
    luggage,
    kids,
    pickupDate,
    pickupTime,
    from,
    to,
    loadingVehicleCategories,
    errorVehicleCategories,
  };
}
