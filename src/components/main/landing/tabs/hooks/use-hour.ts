import { useEffect, useState } from "react";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HourSchema, HourSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";

export default function useHour() {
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
  } = useBooking();

  // Sync form values with context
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

  const vehicleCategories: VehicleType[] = [
    {
      name: "Economy",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 12,
      image: "/images/cars/economy.png",
    },
    {
      name: "VIP",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 24,
      image: "/images/cars/car2.png",
    },
    {
      name: "Comfort",
      passengers: 4,
      luggageCapacity: 4,
      basePrice: 35,
      image: "/images/cars/car3.png",
    },
    {
      name: "SUV",
      passengers: 4,
      luggageCapacity: 4,
      basePrice: 40,
      image: "/images/cars/car6.png",
    },
    {
      name: "Business",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 50,
      image: "/images/cars/car5.png",
    },
    {
      name: "Van",
      passengers: 8,
      luggageCapacity: 6,
      basePrice: 60,
      image: "/images/cars/car7.png",
    },
    {
      name: "Premium",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 150,
      image: "/images/cars/car4.png",
    },
    {
      name: "Minibus",
      passengers: 16,
      luggageCapacity: 16,
      basePrice: 100,
      image: "/images/cars/car8.png",
    },
    {
      name: "Bus",
      passengers: 50,
      luggageCapacity: 50,
      basePrice: 150,
      image: "/images/cars/car9.png",
    },
  ];

  const handleDurationSelect = (minutes: number) => {
    if (pickupTime) {
      const [hours, mins] = pickupTime.split(":").map(Number);
      const pickupDateTime = new Date();
      pickupDateTime.setHours(hours, mins, 0, 0);

      pickupDateTime.setMinutes(pickupDateTime.getMinutes() + minutes);

      const newHours = pickupDateTime.getHours().toString().padStart(2, "0");
      const newMins = pickupDateTime.getMinutes().toString().padStart(2, "0");
      setValue("rideEndsTime", `${newHours}:${newMins}`);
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

  const handleVehicleSelect = (category: (typeof vehicleCategories)[0]) => {
    setVehicleCategory(category.name);
    setPrice(category.basePrice);
  };

  const totalKidsSeats = kids.infant + kids.convertible + kids.booster;

  useEffect(() => {
    setValue("kids", totalKidsSeats);
  }, [totalKidsSeats, setValue]);

  const { push } = useRouter();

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

      showToast("Successfully!");
      push("/my-booking");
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
    handleVehicleSelect,
    handleDurationSelect,
    setShowEndLocation,
    showEndLocation,
    from,
    to
  };
}
