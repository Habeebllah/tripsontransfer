import { useEffect, useState } from "react";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RideSchema, RideSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useAuthentication } from "@/context/authenticaion-context";
import { getCountryNameFromAddress } from "@/utils/country-data";

export default function useRide() {
  const { openAuthModal, isAuthenticated } = useAuthentication();
  const [showReturn, setShowReturn] = useState(false);

  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<RideSchemaType>({
      resolver: zodResolver(RideSchema),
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
    vehicleCategory,
    adults,
    setAdults,
    kids,
    luggage,
    setLuggage,
    pickupDate,
    setPickupDate,
    pickupTime,
    setPickupTime,
    setIsInstant,
    rideEndsDate,
    setRideEndsDate,
    rideEndsTime,
    setRideEndsTime,
  } = useBooking();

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
    to,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    kids,
    setValue,
    rideEndsDate,
    rideEndsTime,
  ]);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "from") setFrom(value.from || "");
      if (name === "to") setTo(value.to || "");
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

    const normalizedFrom = from.trim().toLowerCase();
    const countryName =
      getCountryNameFromAddress(normalizedFrom) || "United States";

    try {
      setFrom(data.from);
      setTo(data.to);
      setAdults(data.adult);
      setLuggage(data.luggage);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);
      setRideEndsDate(data.rideEndsDate?.toISOString() || "");
      setRideEndsTime(data.rideEndsTime || "");

      push(`/my-booking?tab=ride&country=${encodeURIComponent(countryName)}`);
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
    vehicleCategory,
    adults,
    luggage,
    kids,
    pickupDate,
    pickupTime,
    from,
    to,
    setIsInstant,
    showReturn,
    setShowReturn,
    rideEndsDate,
    rideEndsTime,
  };
}
