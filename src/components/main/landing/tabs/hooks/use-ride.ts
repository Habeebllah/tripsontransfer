import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RideSchema, RideSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";

export default function useRide() {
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
  } = useBooking();

  const vehicleCategories = [
    {
      name: "Economy",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 12,
      image: "/images/cars/car1.png",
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

  // Sync form values with context
  useEffect(() => {
    setValue("from", from);
    setValue("to", to);
    setValue("adult", adults);
    setValue("luggage", luggage);
    if (pickupDate) setValue("pickup", new Date(pickupDate));
    setValue("time", pickupTime);
    setValue("kids", kids.infant + kids.convertible + kids.booster);
  }, [from, to, adults, luggage, pickupDate, pickupTime, kids, setValue]);

  // Update context when form values change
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

  const handleVehicleSelect = (category: (typeof vehicleCategories)[0]) => {
    setVehicleCategory(category.name);
    setPrice(category.basePrice);
  };

  const handleAdultChange = (change: number) => {
    const newAdults = Math.max(1, adults + change);
    setAdults(newAdults);
    setValue("adult", newAdults); // Update react-hook-form
  };

  const handleLuggageChange = (change: number) => {
    const newLuggage = Math.max(0, luggage + change);
    setLuggage(newLuggage);
    setValue("luggage", newLuggage); // Update react-hook-form
  };

  const totalKidsSeats = kids.infant + kids.convertible + kids.booster;

  // Update react-hook-form's kids field when totalKidsSeats changes
  useEffect(() => {
    setValue("kids", totalKidsSeats);
  }, [totalKidsSeats, setValue]);

  const { push } = useRouter();

  const onSubmit = async (data: RideSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      // Update booking context with validated form data
      setFrom(data.from);
      setTo(data.to);
      setAdults(data.adult);
      setLuggage(data.luggage);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);
      // vehicleCategory and price are already updated by handleVehicleSelect

      showToast("Successfully!");
      push("/my-booking");
      // reset(); // Do not reset form immediately if data is needed for preview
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
    vehicleCategory, // Expose selected vehicle category
    adults, // Expose adults from context
    luggage, // Expose luggage from context
    kids, // Expose kids from context
    pickupDate, // Expose pickupDate from context
    pickupTime, // Expose pickupTime from context
  };
}
