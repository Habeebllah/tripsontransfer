import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DeliverySchema, DeliverySchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import { useAuthentication } from "@/context/authenticaion-context";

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
    setIsInstant,
    setPackageType,
  } = useBooking();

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

  const onSubmit = async (data: DeliverySchemaType) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    
    try {
      setFrom(data.from);
      setTo(data.to);
      setPickupDate(data.pickup?.toISOString() || "");
      setPickupTime(data.time);
      setComment(data.comment || "");
      setPackageType(data.packageType);

      push("/my-booking?tab=delivery");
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
