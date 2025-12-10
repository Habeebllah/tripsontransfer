import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { showToast } from "@/lib/toast";
import {
  CarrierNotificationSchema,
  CarrierNotificationSchemaType,
} from "../../schemas";

export function useCarrierNotification() {
  const { control, handleSubmit } = useForm<CarrierNotificationSchemaType>({
    resolver: zodResolver(CarrierNotificationSchema),
    defaultValues: {
      newRideRequestViaPush: false,
      newRideRequestViaEmail: true,
      newRideRequestViaSMS: true,
      newRideRequestNearBy: true,
    },
  });

  const onSubmit = async (data: CarrierNotificationSchemaType) => {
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
