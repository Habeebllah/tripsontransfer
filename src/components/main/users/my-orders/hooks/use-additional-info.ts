import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdditionalInfoSchema, AdditionalInfoSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import { createRidesRequestAction } from "@/lib/actions/ride.action";

export default function useAdditionalInfo() {
  const { push } = useRouter();
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<AdditionalInfoSchemaType>({
      resolver: zodResolver(AdditionalInfoSchema),
      defaultValues: {
        flightNumber: "",
        nameOnSign: "",
        additionalComment: "",
      },
    });

  const {
    flightNumber,
    setFlightNumber,
    nameOnSign,
    setNameOnSign,
    additionalComment,
    setAdditionalComment,
    from, // Destructure from useBooking
    to, // Destructure from useBooking
    pickupDate, // Destructure from useBooking
    pickupTime, // Destructure from useBooking
    rideEndsDate, // Destructure from useBooking
    rideEndsTime, // Destructure from useBooking
    adults, // Destructure from useBooking
    kids, // Destructure from useBooking
    luggage, // Destructure from useBooking
    vehicleCategoryId, // Destructure from useBooking
    distance, // Destructure from useBooking
  } = useBooking();

  // Sync form values with context
  useEffect(() => {
    setValue("flightNumber", flightNumber);
    setValue("nameOnSign", nameOnSign);
    setValue("additionalComment", additionalComment);
  }, [flightNumber, nameOnSign, additionalComment, setValue]);

  // Update context when form values change
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "flightNumber") setFlightNumber(value.flightNumber || "");
      if (name === "nameOnSign") setNameOnSign(value.nameOnSign || "");
      if (name === "additionalComment")
        setAdditionalComment(value.additionalComment || "");
    });
    return () => subscription.unsubscribe();
  }, [watch, setFlightNumber, setNameOnSign, setAdditionalComment]);

  const onSubmit = async (data: AdditionalInfoSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);

    try {
      setFlightNumber(data.flightNumber || "");
      setNameOnSign(data.nameOnSign || "");
      setAdditionalComment(data.additionalComment || "");

      // Access context values directly since useBooking() is called at the top level
      if (!from || !to || !pickupDate || !pickupTime || vehicleCategoryId === undefined || !distance) {
        showToast("Missing required booking information.", "error");
        return;
      }

      if (!from || !to || !pickupDate || !pickupTime || vehicleCategoryId === undefined || !distance) {
        showToast("Missing required booking information.", "error");
        return;
      }

      const ridePayload = {
        pickup: from,
        dropoff: to,
        pickup_date: pickupDate,
        pickup_time: pickupTime,
        dropoff_date: rideEndsDate, // Assuming dropoff_date is rideEndsDate
        dropoff_time: rideEndsTime, // Assuming dropoff_time is rideEndsTime
        status: "pending", // Default status, adjust if needed
        is_instant: false, // Adjust based on business logic
        kids: kids.infant + kids.convertible + kids.booster,
        adults: adults,
        luggage: luggage,
        vehicle_category: vehicleCategoryId,
        flight_number: data.flightNumber || "",
        name_to_hold: data.nameOnSign || "",
        comment: data.additionalComment || "",
        distance: distance,
      };

      const response = await createRidesRequestAction(ridePayload);

      if (response.error) {
        showToast(response.message, "error");
      } else {
        showToast(response.message || "Ride request created successfully!", "success");
        push("/user/offers");
      }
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
    flightNumber,
    nameOnSign,
    additionalComment,
  };
}
