import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HourSchema, HourSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";

export default function useHour() {
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<HourSchemaType>({
      resolver: zodResolver(HourSchema),
      defaultValues: {
        from: "",
        pickup: undefined,
        time: "",
        rideEndsDate: undefined,
        rideEndsTime: "",
        duration: "",
        adult: 1,
        kids: 0,
        luggage: 0,
      },
    });

  const {
    from,
    setFrom,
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
    duration,
    setDuration,
  } = useBooking();

  // Sync form values with context
  useEffect(() => {
    setValue("from", from);
    setValue("adult", adults);
    setValue("luggage", luggage);
    if (pickupDate) setValue("pickup", new Date(pickupDate));
    setValue("time", pickupTime);
    if (rideEndsDate) setValue("rideEndsDate", new Date(rideEndsDate));
    setValue("rideEndsTime", rideEndsTime);
    setValue("duration", duration);
    setValue("kids", kids.infant + kids.convertible + kids.booster);
  }, [
    from,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    duration,
    kids,
    setValue,
  ]);

  // Update context when form values change
  useEffect(() => {
    const subscription = watch((value, { name, type }) => {
      if (name === "from") setFrom(value.from || "");
      if (name === "adult") setAdults(value.adult || 1);
      if (name === "luggage") setLuggage(value.luggage || 0);
      if (name === "pickup") setPickupDate(value.pickup?.toISOString() || "");
      if (name === "time") setPickupTime(value.time || "");
      if (name === "rideEndsDate")
        setRideEndsDate(value.rideEndsDate?.toISOString() || "");
      if (name === "rideEndsTime") setRideEndsTime(value.rideEndsTime || "");
      if (name === "duration") setDuration(value.duration || "");
    });
    return () => subscription.unsubscribe();
  }, [
    watch,
    setFrom,
    setAdults,
    setLuggage,
    setPickupDate,
    setPickupTime,
    setRideEndsDate,
    setRideEndsTime,
    setDuration,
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

  const onSubmit = async (data: HourSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      setFrom(data.from);
      setAdults(data.adult);
      setLuggage(data.luggage);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);
      setRideEndsDate(data.rideEndsDate?.toISOString() || "");
      setRideEndsTime(data.rideEndsTime);
      setDuration(data.duration);

      showToast("Successfully!");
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
    duration,
  };
}
