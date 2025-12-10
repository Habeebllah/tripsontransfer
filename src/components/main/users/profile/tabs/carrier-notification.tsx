"use client";

import { Controller } from "react-hook-form";
import { useCarrierNotification } from "./hooks/use-carrier-notification";
import { Switch } from "@/components/ui/form/switch";

export default function CarrierNotification() {
  const { control, onSubmit } = useCarrierNotification();

  return (
    <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
      <div className="border-Grey-50 w-full border-b px-4 py-2">
        <h2 className="text-Grey-900 text-base font-semibold">
          Carrier Notification
        </h2>
      </div>
      <form onSubmit={onSubmit} className="w-full space-y-4 px-4 pb-5">
        <Controller
          name="newRideRequestViaPush"
          control={control}
          render={({ field }) => (
            <div className="flex-between w-full">
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                Receive notification about new ride request by push
              </p>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />
        <Controller
          name="newRideRequestViaEmail"
          control={control}
          render={({ field }) => (
            <div className="flex-between w-full">
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                Receive notification about new ride request by email
              </p>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />
        <Controller
          name="newRideRequestViaSMS"
          control={control}
          render={({ field }) => (
            <div className="flex-between w-full">
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                Receive notification about new ride request by SMS
              </p>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />
        <Controller
          name="newRideRequestNearBy"
          control={control}
          render={({ field }) => (
            <div className="flex-between w-full">
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                Receive pushes about nearby requests
              </p>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />
      </form>
    </div>
  );
}
