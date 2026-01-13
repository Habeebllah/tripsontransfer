import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdditionalInfoSchema, AdditionalInfoSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import {
  createRidesRequestAction,
  createRideHourlyRequestAction,
} from "@/lib/actions/ride.action";
import { handleSuccess } from "@/helpers/status";
import { getDistanceUnit } from "./use-distance-conversion";
import { useAuthentication } from "@/context/authenticaion-context";
import { useApplication } from "@/context/application-context";
import {
  multiplyDistanceValueByTwo,
  multiplyEstimatedTimeByTwo,
} from "@/helpers/string";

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
    duration,
  } = useBooking();
  const { currency } = useApplication();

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

  const isReturnRide = Boolean(rideEndsDate && rideEndsTime);
  const distanceValue = parseFloat(distance.replace(/,/g, "")).toFixed(2);

  const finalDistance = isReturnRide
    ? multiplyDistanceValueByTwo(distance)
    : distanceValue;

  const finalDuration = isReturnRide
    ? multiplyEstimatedTimeByTwo(duration ?? "")
    : duration;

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
          distance: finalDistance,
          estimated_time: finalDuration,
          distance_unit: getDistanceUnit(distance) || "km",
          currency: currency.code as CurrencyCode,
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
          duration_hours: duration,
          adults: adults,
          kids: kids.infant + kids.convertible + kids.booster,
          luggage: luggage,
          vehicle_category: vehicleCategoryId,
          flight_number: data.flightNumber || "",
          name_to_hold: data.nameOnSign || "",
          comment: data.additionalComment || "",
          distance: finalDistance,
          estimated_time: finalDuration,
          distance_unit: getDistanceUnit(distance) || "km",
          currency: currency.code as CurrencyCode,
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
