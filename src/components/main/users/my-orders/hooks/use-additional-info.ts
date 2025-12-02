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

export default function useAdditionalInfo({
  currentTab,
}: {
  currentTab: RideTab;
}) {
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
  } = useBooking();

  const { durationHours } = useRideDuration(
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    Number(distance),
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

  const onSubmit = async (data: AdditionalInfoSchemaType) => {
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
          vehicleCategoryId === undefined ||
          !distance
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
          status: "pending",
          is_instant: false,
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
          resetBookingProvider();
          handleSuccess(
            response.message || "Ride request created successfully!",
            push,
            "/user/offers",
          );
        }
      } else if (currentTab === "delivery") {
        if (!from || !to || !pickupDate || !pickupTime || !distance) {
          showToast("Missing required booking information.", "error");
          return;
        }

        const deliveryPayload = {
          pickup_address: from,
          dropoff_address: to,
          is_instant: false,
          date: pickupDate,
          time: pickupTime,
          comment: data.additionalComment || "",
          package_type: "product",
          status: "pending",
        };

        const response = await createRideDeliveryRequestAction(deliveryPayload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          resetBookingProvider();
          handleSuccess(
            response.message || "Delivery request created successfully!",
            push,
            "/user/offers",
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
          kids === undefined ||
          luggage === undefined ||
          vehicleCategoryId === undefined ||
          !distance
        ) {
          showToast("Missing required booking information.", "error");
          return;
        }

        const hourlyPayload = {
          pickup_address: from,
          dropoff_address: to,
          is_instant: false,
          pickup_date: pickupDate,
          pickup_time: pickupTime,
          dropoff_date: rideEndsDate,
          dropoff_time: rideEndsTime,
          duration_hours: durationHours,
          adults: adults,
          kids: kids.infant + kids.convertible + kids.booster,
          luggage: luggage,
          vehicle_category: vehicleCategoryId,
          flight_number: data.flightNumber || "",
          name_to_hold: data.nameOnSign || "",
          comment: data.additionalComment || "",
          status: "pending",
        };

        const response = await createRideHourlyRequestAction(hourlyPayload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          resetBookingProvider();
          handleSuccess(
            response.message || "Hourly request created successfully!",
            push,
            "/user/offers",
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
    vehicleCategoryId
  };
}
