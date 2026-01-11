import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { showToast } from "@/lib/toast";
import {
  PassengerNotificationSchema,
  PassengerNotificationSchemaType,
} from "../../schemas";
import { useEffect, useState } from "react";
import {
  getPassengerNotifications,
  setPassengerNotifications,
} from "@/lib/storages";

export function usePassengerNotification() {
  const [loading, setLoading] = useState(true);

  const { control, handleSubmit, reset, watch } =
    useForm<PassengerNotificationSchemaType>({
      resolver: zodResolver(PassengerNotificationSchema),
      defaultValues: {
        newOfferFromCarriers: false,
        newAndSpecial: false,
      },
    });

  useEffect(() => {
    const stored = getPassengerNotifications();

    reset(
      stored ?? {
        newOfferFromCarriers: true,
        newAndSpecial: true,
      },
    );

    setLoading(false);
  }, [reset]);

  // Persist changes automatically
  useEffect(() => {
    if (loading) return;

    const subscription = watch((value) => {
      setPassengerNotifications(value as PassengerNotificationSchemaType);
    });

    return () => subscription.unsubscribe();
  }, [watch, loading]);

  const onSubmit = async (data: PassengerNotificationSchemaType) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Notification Settings saved:", data);
        showToast("Notification settings updated successfully!");
        resolve(true);
      }, 1000);
    });
  };

  return {
    onSubmit: handleSubmit(onSubmit),
    control,
    loading,
  };
}
