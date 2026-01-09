"use client";

import { Controller } from "react-hook-form";
import { usePassengerNotification } from "./hooks/use-passenger-notification";
import { Switch } from "@/components/ui/form/switch";

export default function PassengerNotification() {
  const { control, onSubmit, loading } = usePassengerNotification();

  if (loading)
    return (
      <div className="space-y-4 px-4 pb-5">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="bg-Grey-100 h-10 w-full animate-pulse rounded-md"
          />
        ))}
      </div>
    );

  return (
    <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
      <div className="border-Grey-50 w-full border-b px-4 py-2">
        <h2 className="text-Grey-900 text-base font-semibold">
          Passenger Notification
        </h2>
      </div>
      <form onSubmit={onSubmit} className="w-full space-y-4 px-4 pb-5">
        <Controller
          name="newOfferFromCarriers"
          control={control}
          render={({ field }) => (
            <div className="flex-between w-full">
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                Recieve notification of new offers from carriers
              </p>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />
        <Controller
          name="newAndSpecial"
          control={control}
          render={({ field }) => (
            <div className="flex-between w-full">
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                Receive news and special offers
              </p>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />
      </form>
    </div>
  );
}
