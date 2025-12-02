import { useEffect, useState } from "react";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HourSchema, HourSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useAuthentication } from "@/context/authenticaion-context";
import { getAllVehicleCategoriesApi } from "@/services/apis/ride.api";

export default function useHour() {
  const { openAuthModal, isAuthenticated } = useAuthentication();
  const [showEndLocation, setShowEndLocation] = useState(false);
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<HourSchemaType>({
      resolver: zodResolver(HourSchema),
      defaultValues: {
        from: "",
        to: "",
        pickup: undefined,
        time: "",
        rideEndsDate: undefined,
        rideEndsTime: "",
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
    adults,
    setAdults,
    kids,
    luggage,
    setLuggage,
    pickupDate,
    setPickupDate,
    pickupTime,
    setPickupTime,
    rideEndsDate,
    setRideEndsDate,
    rideEndsTime,
    setRideEndsTime,
    vehicleCategory,
    setVehicleCategory,
    setPrice,
    setVehicleCategoryId,
  } = useBooking();

  const [vehicleCategories, setVehicleCategories] = useState<VehicleCategory[]>(
    [],
  );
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
    if (rideEndsDate) setValue("rideEndsDate", new Date(rideEndsDate));
    setValue("rideEndsTime", rideEndsTime);
    setValue("kids", kids.infant + kids.convertible + kids.booster);
  }, [
    from,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    kids,
    setValue,
    to,
  ]);

  // Update context when form values change
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "from") setFrom(value.from || "");
      if (name === "to") setTo(value.from || "");
      if (name === "adult") setAdults(value.adult || 1);
      if (name === "luggage") setLuggage(value.luggage || 0);
      if (name === "pickup") setPickupDate(value.pickup?.toISOString() || "");
      if (name === "time") setPickupTime(value.time || "");
      if (name === "rideEndsDate")
        setRideEndsDate(value.rideEndsDate?.toISOString() || "");
      if (name === "rideEndsTime") setRideEndsTime(value.rideEndsTime || "");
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
    setRideEndsDate,
    setRideEndsTime,
  ]);

  const handleDurationSelect = (minutes: number) => {
    if (pickupTime && pickupDate) {
      // First, parse pickupTime
      const [timePart, pickupAmpm] = pickupTime.split(" "); // Renamed ampm to pickupAmpm
      const [initialHours, mins] = timePart.split(":").map(Number);
      let hours = initialHours;

      if (pickupAmpm === "PM" && hours !== 12) { // Use pickupAmpm here
        hours += 12;
      } else if (pickupAmpm === "AM" && hours === 12) { // Use pickupAmpm here
        hours = 0; // Midnight (12 AM) is 0 hours in 24-hour format
      }

      const rideEnds = new Date(pickupDate); // Start with the pickup date
      rideEnds.setHours(hours, mins, 0, 0); // Set time based on parsed pickupTime
      rideEnds.setMinutes(rideEnds.getMinutes() + minutes); // Add the duration

      const endHours = rideEnds.getHours();
      const endMins = rideEnds.getMinutes().toString().padStart(2, "0");

      let displayEndHour = endHours;
      let endAmpm = "AM"; // Declared a new variable endAmpm
      if (endHours >= 12) {
        endAmpm = "PM";
        if (endHours > 12) {
          displayEndHour -= 12;
        }
      } else if (endHours === 0) {
        displayEndHour = 12;
      }

      const formattedEndTime = `${displayEndHour.toString().padStart(2, "0")}:${endMins} ${endAmpm}`; // Use endAmpm here

      // Update the rideEndsDate and rideEndsTime in the form
      setValue("rideEndsDate", rideEnds);
      setValue("rideEndsTime", formattedEndTime);
    }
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

  const handleVehicleSelect = (category: VehicleCategory) => {
    setVehicleCategory(category);
    setVehicleCategoryId(category.id);
    setPrice(Number(category.min_estimated_price_per_km)); 
  };

  const totalKidsSeats = kids.infant + kids.convertible + kids.booster;

  useEffect(() => {
    setValue("kids", totalKidsSeats);
  }, [totalKidsSeats, setValue]);

  const { push } = useRouter();

  const onSubmit = async (data: HourSchemaType) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    
    try {
      setFrom(data.from);
      setAdults(data.adult);
      setLuggage(data.luggage);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);
      setRideEndsDate(data.rideEndsDate?.toISOString() || "");
      setRideEndsTime(data.rideEndsTime);

      push("/my-booking?tab=hour");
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
    handleAdultChange,
    handleLuggageChange,
    totalKidsSeats,
    adults,
    luggage,
    kids,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    vehicleCategories,
    vehicleCategory,
    loadingVehicleCategories,
    errorVehicleCategories,
    handleVehicleSelect,
    handleDurationSelect,
    setShowEndLocation,
    showEndLocation,
    from,
    to,
  };
}
