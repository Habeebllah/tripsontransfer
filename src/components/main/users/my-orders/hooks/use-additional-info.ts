import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdditionalInfoSchema, AdditionalInfoSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import {
  createRidesRequestAction,
  createRideDeliveryRequestAction,
  createRideHourlyRequestAction,
} from "@/lib/actions/ride.action";
import { useRideDuration } from "./use-ride-duration";
import { handleSuccess } from "@/helpers/status";
import {
  getDistanceUnit,
  useDistanceConversion,
} from "./use-distance-conversion";
import { useAuthentication } from "@/context/authenticaion-context";

export default function useAdditionalInfo({
  currentTab,
}: {
  currentTab: RideTab;
}) {
  const { openAuthModal, isAuthenticated } = useAuthentication();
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
    from,
    to,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    adults,
    kids,
    luggage,
    vehicleCategoryId,
    distance,
    resetBookingProvider,
    isInstant,
    comment,
    packageType,
  } = useBooking();

  const { estimatedArrival, estimatedMinutes } = useRideDuration(
    pickupDate,
    pickupTime,
    distance,
    rideEndsDate,
    rideEndsTime,
  );

  useEffect(() => {
    setValue("flightNumber", flightNumber);
    setValue("nameOnSign", nameOnSign);
    setValue("additionalComment", additionalComment);
  }, [flightNumber, nameOnSign, additionalComment, setValue]);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "flightNumber") setFlightNumber(value.flightNumber || "");
      if (name === "nameOnSign") setNameOnSign(value.nameOnSign || "");
      if (name === "additionalComment")
        setAdditionalComment(value.additionalComment || "");
    });
    return () => subscription.unsubscribe();
  }, [watch, setFlightNumber, setNameOnSign, setAdditionalComment]);

  const { kilometers } = useDistanceConversion(distance);

  const onSubmit = async (data: AdditionalInfoSchemaType) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    
    try {
      setFlightNumber(data.flightNumber || "");
      setNameOnSign(data.nameOnSign || "");
      setAdditionalComment(data.additionalComment || "");

      if (currentTab === "ride") {
        if (
          !from ||
          !to ||
          !pickupDate ||
          !pickupTime ||
          vehicleCategoryId === undefined
        ) {
          showToast("Missing required booking information.", "error");
          return;
        }

        const ridePayload = {
          pickup: from,
          dropoff: to,
          pickup_date: pickupDate,
          pickup_time: pickupTime,
          dropoff_date: rideEndsDate,
          dropoff_time: rideEndsTime,
          is_instant: isInstant,
          kids: kids.infant + kids.convertible + kids.booster,
          adults: adults,
          luggage: luggage,
          vehicle_category: vehicleCategoryId,
          flight_number: data.flightNumber || "",
          name_to_hold: data.nameOnSign || "",
          comment: data.additionalComment || "",
          distance: kilometers || 0,
          estimated_time: `${estimatedArrival} (${estimatedMinutes}m)`,
          distance_unit: getDistanceUnit(distance) || "km",
        };

        const response = await createRidesRequestAction(ridePayload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          resetBookingProvider();
          handleSuccess(
            response.message || "Ride request created successfully!",
            push,
            "/user/my-orders",
          );
        }
      } else if (currentTab === "delivery") {
        if (!from || !to || !pickupDate || !pickupTime) {
          showToast("Missing required booking information.", "error");
          return;
        }

        const deliveryPayload = {
          pickup_address: from,
          dropoff_address: to,
          is_instant: isInstant,
          date: pickupDate,
          time: pickupTime,
          comment: comment || "",
          package_type: packageType,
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
      } else if (currentTab === "hour") {
        if (
          !from ||
          !to ||
          !pickupDate ||
          !pickupTime ||
          !rideEndsDate ||
          !rideEndsTime ||
          adults === undefined ||
          luggage === undefined ||
          vehicleCategoryId === undefined
        ) {
          showToast("Missing required booking information.", "error");
          return;
        }

        const hourlyPayload = {
          pickup_address: from,
          dropoff_address: to,
          is_instant: isInstant,
          pickup_date: pickupDate,
          pickup_time: pickupTime,
          dropoff_date: rideEndsDate,
          dropoff_time: rideEndsTime,
          duration_hours: `${estimatedArrival} (${estimatedMinutes}m)`,
          adults: adults,
          kids: kids.infant + kids.convertible + kids.booster,
          luggage: luggage,
          vehicle_category: vehicleCategoryId,
          flight_number: data.flightNumber || "",
          name_to_hold: data.nameOnSign || "",
          comment: data.additionalComment || "",
        };

        const response = await createRideHourlyRequestAction(hourlyPayload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          resetBookingProvider();
          handleSuccess(
            response.message || "Hourly request created successfully!",
            push,
            "/user/my-orders",
          );
        }
      } else {
        showToast("Invalid ride tab selected.", "error");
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
    vehicleCategoryId,
  };
}
