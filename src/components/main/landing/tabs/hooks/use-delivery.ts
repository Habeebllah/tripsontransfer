import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DeliverySchema, DeliverySchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";

export default function useDelivery() {
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<DeliverySchemaType>({
      resolver: zodResolver(DeliverySchema),
      defaultValues: {
        from: "",
        to: "",
        pickup: undefined,
        time: "",
        comment: "",
        deliveryType: "",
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
    setComment,
    deliveryType,
    setDeliveryType,
  } = useBooking();

  // Sync form values with context
  useEffect(() => {
    setValue("from", from);
    setValue("to", to);
    if (pickupDate) setValue("pickup", new Date(pickupDate));
    setValue("time", pickupTime);
    setValue("comment", comment);
    setValue("deliveryType", deliveryType);
  }, [from, to, pickupDate, pickupTime, comment, deliveryType, setValue]);

  // Update context when form values change
  useEffect(() => {
    const subscription = watch((value, { name, type }) => {
      if (name === "from") setFrom(value.from || "");
      if (name === "to") setTo(value.to || "");
      if (name === "pickup") setPickupDate(value.pickup?.toISOString() || "");
      if (name === "time") setPickupTime(value.time || "");
      if (name === "comment") setComment(value.comment || "");
      if (name === "deliveryType") setDeliveryType(value.deliveryType || "");
    });
    return () => subscription.unsubscribe();
  }, [
    watch,
    setFrom,
    setTo,
    setPickupDate,
    setPickupTime,
    setComment,
    setDeliveryType,
  ]);

  const onSubmit = async (data: DeliverySchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      setFrom(data.from);
      setTo(data.to);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);
      setComment(data.comment || "");
      setDeliveryType(data.deliveryType);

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
    from,
    to,
    pickupDate,
    pickupTime,
    comment,
    deliveryType,
  };
}
