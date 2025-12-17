import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DeliverySchema, DeliverySchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import { useAuthentication } from "@/context/authenticaion-context";
import { createRideDeliveryRequestAction } from "@/lib/actions/ride.action";
import { handleSuccess } from "@/helpers/status";
import { useRideDuration } from "@/components/main/users/my-orders/hooks/use-ride-duration";
import {
  getDistanceUnit,
  useDistanceConversion,
} from "@/components/main/users/my-orders/hooks/use-distance-conversion";
import { useApplication } from "@/context/application-context";

export default function useDelivery() {
  const { openAuthModal, isAuthenticated } = useAuthentication();
  const { push } = useRouter();
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<DeliverySchemaType>({
      resolver: zodResolver(DeliverySchema),
      defaultValues: {
        from: "",
        to: "",
        pickup: undefined,
        time: "",
        packageType: "",
        comment: "",
      },
    });

  const {
    from,
    setFrom,
    to,
    setTo,
    pickupDate,
    setPickupDate,
    pickupTime,
    setPickupTime,
    comment,
    packageType,
    setComment,
    isInstant,
    setIsInstant,
    setPackageType,
    resetBookingProvider,
    distance,
    rideEndsDate,
    rideEndsTime,
  } = useBooking();
  const { currency } = useApplication();

  // Sync form values with context
  useEffect(() => {
    setValue("from", from);
    setValue("to", to);
    if (pickupDate) setValue("pickup", new Date(pickupDate));
    setValue("time", pickupTime);
    setValue("packageType", packageType);
  }, [from, to, pickupDate, pickupTime, setValue, packageType]);

  // Update context when form values change
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "from") setFrom(value.from || "");
      if (name === "to") setTo(value.to || "");
      if (name === "pickup") setPickupDate(value.pickup?.toISOString() || "");
      if (name === "time") setPickupTime(value.time || "");
      if (name === "comment") setComment(value.comment || "");
      if (name === "packageType") setPackageType(value.packageType || "");
    });
    return () => subscription.unsubscribe();
  }, [
    watch,
    setFrom,
    setTo,
    setPickupDate,
    setPickupTime,
    setComment,
    setPackageType,
  ]);

  const { estimatedArrival, estimatedMinutes } = useRideDuration(
    pickupDate,
    pickupTime,
    distance,
    rideEndsDate,
    rideEndsTime,
  );

  const { kilometers } = useDistanceConversion(distance);

  const onSubmit = async (data: DeliverySchemaType) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }

    try {
      const deliveryPayload = {
        pickup_address: data.from,
        dropoff_address: data.to,
        is_instant: isInstant,
        date: pickupDate,
        time: pickupTime,
        comment: data.comment ?? "",
        package_type: data.packageType,
        distance: String(kilometers) || "",
        estimated_time: `${estimatedArrival} (${estimatedMinutes}m)`,
        distance_unit: getDistanceUnit(distance) || "km",
        currency: currency.code as CurrencyCode,
      };

      const response = await createRideDeliveryRequestAction(deliveryPayload);

      if (response.error) {
        showToast(response.message, "error");
      } else {
        resetBookingProvider();
        handleSuccess(
          response.message || "Delivery request created successfully!",
          push,
          "/user/my-orders",
        );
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
    from,
    to,
    pickupDate,
    pickupTime,
    comment,
    setIsInstant,
  };
}
