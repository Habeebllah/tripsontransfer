import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { showToast } from "@/lib/toast";
import {
  PassengerNotificationSchema,
  PassengerNotificationSchemaType,
} from "../../schemas";

export function usePassengerNotification() {
  const { control, handleSubmit } = useForm<PassengerNotificationSchemaType>({
    resolver: zodResolver(PassengerNotificationSchema),
    defaultValues: {
      newOfferFromCarriers: false,
      newAndSpecial: true,
    },
  });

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
  };
}
